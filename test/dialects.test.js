import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { DIALECTS, KINDS, callerName } from "../public/js/data/dialects.js";
import { COUNTRIES, LEVELS, TYPES, SKITS, skitsFor } from "../public/js/data/skits.js";
import { meVoice } from "../public/js/review.js";
import { localVoice } from "../public/js/tts.js";
import worker from "../worker/index.js";

test("every country has a dialect guide with sounds, grammar, habits, words and a way to answer the phone", () => {
  assert.deepEqual(Object.keys(DIALECTS).sort(), Object.keys(COUNTRIES).sort());
  for (const [c, D] of Object.entries(DIALECTS)) {
    for (const k of ["talk", "hint", "locale"]) assert.ok(D[k], `${c} ${k}`);
    for (const k of Object.keys(KINDS)) assert.ok(D.points.some((p) => p.kind === k), `${c}: no ${k}`);
    for (const p of D.points) assert.ok(KINDS[p.kind] && p.t && p.d && p.es && p.en, `${c}: ${p.t}`);
    assert.ok(D.words.length >= 8 && D.words.every((w) => w.length === 3 && w.every(Boolean)), c);
    assert.ok(D.phone.answer && D.phone.hi.includes("{name}") && D.phone.bye, c);
  }
});

test("every country has at least one skit for each area of life in every level", () => {
  for (const c of Object.keys(COUNTRIES)) for (const L of LEVELS) for (const t of Object.keys(TYPES))
    assert.ok(skitsFor(c, L.n).some((s) => s.type === t), `${c} level ${L.n} ${t}`);
});

test("Spain sounds like Spain, Mexico like Mexico", () => {
  const spain = ["carina", "diana", "nestor", "alvaro"];
  for (const s of SKITS.filter((x) => x.country === "es")) {
    for (const v of Object.values(s.cast)) assert.ok(spain.includes(v.voice), s.id);
    assert.ok(spain.includes(meVoice(s)), s.id);
  }
  for (const s of SKITS.filter((x) => x.country !== "es")) for (const v of Object.values(s.cast)) assert.ok(!spain.includes(v.voice), s.id);
});

test("a good local voice on the device is used where there is no AI voice from that country", () => {
  const voices = [{ name: "Microsoft Tomas Online (Natural) - Spanish (Argentina)", lang: "es-AR" }, { name: "Microsoft Elena Online (Natural) - Spanish (Argentina)", lang: "es-AR" }, { name: "Paulina", lang: "es-MX" }, { name: "Francisca", lang: "es-CL" }];
  assert.match(localVoice("ar", "selena", "f", voices).name, /Elena/);
  assert.match(localVoice("ar", "aquila", "m", voices).name, /Tomas/);
  assert.equal(localVoice("cl", "selena", "f", voices), null); // robotic voice: the AI one is better
  assert.equal(localVoice("es", "carina", "f", voices), null);
});

test("the service worker keeps every module and skit file for offline use", () => {
  const sw = readFileSync("public/sw.js", "utf8");
  const files = [...readdirSync("public/js").filter((f) => f.endsWith(".js")).map((f) => `js/${f}`), ...readdirSync("public/js/data").filter((f) => f.endsWith(".js")).map((f) => `js/data/${f}`), ...readdirSync("public/js/data/skits").map((f) => `js/data/skits/${f}`)];
  for (const f of files) assert.ok(sw.includes(`"${f}"`), f);
});

// ── which voice says a line ──
function voiceEnv(t, { allow = true, own = true } = {}) {
  const kv = new Map(), used = [];
  t.mock.method(globalThis, "fetch", async () => { if (!own) throw new Error("asleep"); used.push("own"); return new Response(new Uint8Array(900), { headers: { "content-type": "audio/mpeg" } }); });
  globalThis.caches = { default: { match: async () => undefined, put: async () => {} } };
  const env = {
    TTS_ORIGIN: "https://mac.example", VOICES: { get: async (k) => kv.get(k) ?? null, put: async (k, v) => void kv.set(k, v) },
    CALLS: { idFromName: (n) => n, get: () => ({ fetch: async () => Response.json({ ok: allow }) }) },
    AI: { run: async () => { used.push("aura"); return new Response(new Uint8Array(900)); } },
  };
  const say = async (voice) => {
    const jobs = [];
    const r = await worker.fetch(new Request(`https://x/api/tts?voice=${voice}&text=Hola`), env, { waitUntil: (p) => jobs.push(p) });
    await Promise.all(jobs);
    return r;
  };
  return { say, used, kv };
}

test("accent voices are recorded once and then reused", async (t) => {
  const v = voiceEnv(t);
  assert.equal((await v.say("nestor")).headers.get("x-voice-source"), "aura");
  assert.equal((await v.say("nestor")).headers.get("x-voice-source"), "aura");
  assert.deepEqual(v.used, ["aura"]);
  assert.equal(v.kv.size, 1);
});

test("when today's allowance is used up the owner's own voice stands in, and isn't kept", async (t) => {
  const v = voiceEnv(t, { allow: false });
  const r = await v.say("nestor");
  assert.equal(r.headers.get("x-voice-source"), "own");
  assert.equal(r.headers.get("x-voice-standin"), "1");
  assert.equal(v.kv.size, 0);
});

test("neutral voices use the free server first; if it's asleep, Workers AI speaks anyway", async (t) => {
  assert.equal((await voiceEnv(t).say("selena")).headers.get("x-voice-source"), "own");
  t.mock.reset();
  assert.equal((await voiceEnv(t, { allow: false, own: false }).say("nestor")).headers.get("x-voice-source"), "aura");
});

test("whoever calls has a name they can say on the phone", () => {
  assert.equal(callerName({ name: "Carmen, la casera", gender: "f" }, "es"), "Carmen");
  assert.equal(callerName({ name: "Señor", gender: "m" }, "es"), "Sergio");
  assert.equal(callerName({ name: "Señora Carmen", gender: "f" }, "pe"), "Señora Carmen");
  assert.equal(callerName({ name: "Oficial del banco", gender: "f" }, "pr"), "Yari");
  for (const s of SKITS) for (const c of [s.cast[s.lines.find((l) => s.cast[l.who]).who]]) assert.match(callerName(c, s.country), /^\p{Lu}[\p{L}]+( \p{Lu}[\p{L}]+)*$/u, `${s.id}: ${c.name}`);
});
