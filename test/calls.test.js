import { test } from "node:test";
import assert from "node:assert/strict";
import { encrypt, jwk, vapidHeader, unb64u, b64u } from "../worker/push.js";
import { Caller, calls, cleanConfig, dayPlan, nextCall, wall, atWall, MAX_CALLS } from "../worker/calls.js";
import worker from "../worker/index.js";
import stocksWorker from "../stocks/worker/index.js";
import knowWorker from "../know/worker/index.js";
import { readFileSync } from "node:fs";

// ── encryption: the worked example in RFC 8291, appendix A ──
const RFC = {
  text: "When I grow up, I want to be a watermelon",
  p256dh: "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4",
  auth: "BTBZMqHH6r4Tts7J_aSIgg",
  asPub: "BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8",
  asPriv: "yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw",
  salt: "DGv6ra1nlYgDCS1FRnbzlw",
  body: "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN",
};
const ec = { name: "ECDH", namedCurve: "P-256" };

test("push messages are encrypted exactly as the standard's example", async () => {
  const keys = {
    publicKey: await crypto.subtle.importKey("raw", unb64u(RFC.asPub), ec, true, []),
    privateKey: await crypto.subtle.importKey("jwk", jwk(RFC.asPub, RFC.asPriv), ec, true, ["deriveBits"]),
  };
  assert.equal(b64u(await encrypt(RFC.text, RFC, { keys, salt: unb64u(RFC.salt) })), RFC.body);
});

test("the VAPID signature checks out and names the push service", async () => {
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const publicKey = b64u(await crypto.subtle.exportKey("raw", pair.publicKey));
  const privateKey = (await crypto.subtle.exportKey("jwk", pair.privateKey)).d;
  const h = await vapidHeader("https://fcm.googleapis.com/fcm/send/abc", { publicKey, privateKey, subject: "https://x.example" });
  const [, h1, p1, sig, k] = h.match(/^vapid t=([\w-]+)\.([\w-]+)\.([\w-]+), k=([\w-]+)$/);
  assert.equal(k, publicKey);
  const claims = JSON.parse(Buffer.from(p1, "base64url"));
  assert.equal(claims.aud, "https://fcm.googleapis.com");
  assert.ok(claims.exp * 1000 < Date.now() + 24 * 3600e3);
  assert.ok(await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, pair.publicKey, unb64u(sig), new TextEncoder().encode(`${h1}.${p1}`)));
});

// ── when to call ──
const NY = "America/New_York";

test("every number of calls from 1 to 10 lands inside the chosen hours, spread out", () => {
  for (let n = 1; n <= MAX_CALLS; n++) for (let d = 1; d <= 28; d++) {
    const plan = dayPlan(`2026-02-${String(d).padStart(2, "0")}`, { n, from: 9, to: 21, seed: "s" });
    assert.equal(plan.length, n);
    const part = 720 / n;
    plan.forEach((m, k) => {
      assert.ok(m >= 540 && m < 1260, `${m}`);
      if (k) assert.ok(m - plan[k - 1] >= Math.floor(part * 0.2) - 1, `${n} calls: ${plan}`);
    });
  }
  assert.notDeepEqual(dayPlan("2026-02-01", { n: 3, from: 9, to: 21, seed: "s" }), dayPlan("2026-02-02", { n: 3, from: 9, to: 21, seed: "s" }));
});

test("following nextCall through a day rings exactly n times a day, in local time", () => {
  for (const tz of [NY, "America/Mexico_City", "Europe/Madrid", "Asia/Kolkata"]) for (const n of [1, 4, 10]) {
    const cfg = { n, from: 8, to: 22, tz, seed: "abc" };
    let t = Date.parse("2026-03-01T00:00:00Z");
    const byDay = {};
    while (t < Date.parse("2026-04-05T00:00:00Z")) { // crosses both clock changes
      t = nextCall(t, cfg);
      const w = wall(t, tz);
      assert.ok(w.min >= 480 && w.min < 1320, `${tz} ${w.day} ${w.min}`);
      byDay[w.day] = (byDay[w.day] ?? 0) + 1;
    }
    for (const c of Object.values(byDay).slice(1, -1)) assert.equal(c, n);
  }
});

test("clock times are right on both sides of a clock change", () => {
  assert.equal(new Date(atWall("2026-03-07", 540, NY)).toISOString(), "2026-03-07T14:00:00.000Z");
  assert.equal(new Date(atWall("2026-03-08", 540, NY)).toISOString(), "2026-03-08T13:00:00.000Z");
});

// ── what the app sends ──
const sub = { endpoint: "https://fcm.googleapis.com/fcm/send/abc", keys: { p256dh: RFC.p256dh, auth: RFC.auth } };
const good = { sub, n: 3, from: 9, to: 21, tz: NY, queue: [{ skit: "mx-1", name: "Toño", title: "Uno", flag: "🇲🇽" }, { skit: "mx-2", name: "Lupe", title: "Dos", flag: "🇲🇽" }] };

test("settings are checked: 1–10 calls, sensible hours, real push services only", () => {
  assert.equal(typeof cleanConfig(good), "object");
  for (const bad of [{ n: 0 }, { n: 11 }, { n: 2.5 }, { from: 20, to: 21 }, { tz: "Nowhere/Land" }, { tz: undefined }, { queue: [] },
    { sub: { ...sub, endpoint: "https://evil.example/x" } }, { sub: { ...sub, endpoint: "http://fcm.googleapis.com/x" } }, { sub: { ...sub, endpoint: "https://fcm.googleapis.com.evil.example/x" } }])
    assert.equal(typeof cleanConfig({ ...good, ...bad }), "string", JSON.stringify(bad));
  for (const ok of ["https://jmt17.google.com/fcm/send/x", "https://web.push.apple.com/Qx", "https://updates.push.services.mozilla.com/wpush/v2/x", "https://wns2-bl2p.notify.windows.com/w/?token=x"])
    assert.equal(typeof cleanConfig({ ...good, sub: { ...sub, endpoint: ok } }), "object", ok);
});

// ── the calling object, with a fake clock, storage and push service ──
function setup(t, start = "2026-06-01T12:00:00Z") {
  let now = Date.parse(start), alarm = null, reply = 201;
  const m = new Map(), sent = [];
  t.mock.method(Date, "now", () => now);
  t.mock.method(globalThis, "fetch", async (url, o) => { sent.push({ url, ...o, at: now }); return new Response("", { status: reply }); });
  const storage = { get: async (k) => structuredClone(m.get(k)), put: async (k, v) => void m.set(k, structuredClone(v)), deleteAll: async () => m.clear(), setAlarm: async (x) => { alarm = x; }, deleteAlarm: async () => { alarm = null; } };
  const env = { VAPID_PUBLIC: RFC.asPub, VAPID_PRIVATE: RFC.asPriv, SITE: "https://x.example" };
  const caller = new Caller({ storage }, env);
  const pushes = [];
  const push = caller.push.bind(caller);
  caller.push = (cfg, p) => (pushes.push(p), push(cfg, p));
  env.CALLS = { idFromName: (n) => n, get: () => ({ fetch: (u, o) => caller.fetch(new Request(u, o)) }) };
  return {
    env, sent, pushes, m, get alarm() { return alarm; }, set reply(r) { reply = r; },
    call: async (method, path, body) => { const r = await worker.fetch(new Request(`https://x/api/calls/${path}`, { method, body: body && JSON.stringify(body) }), env, {}); return { status: r.status, ...(await r.json()) }; },
    tick: async () => { now = alarm; alarm = null; await caller.alarm(); },
    wait: (ms) => { now += ms; },
  };
}
const ID = "a".repeat(32);

test("turning calls on rings the chosen number of times a day, with a different skit each time", async (t) => {
  const s = setup(t, "2026-06-01T04:30:00Z"); // half past midnight in New York
  assert.equal((await s.call("PUT", ID, { ...good, n: 10 })).on, true);
  for (let i = 0; i < 20; i++) await s.tick();
  assert.equal(s.sent.length, 20);
  assert.deepEqual([...new Set(s.sent.map((x) => wall(x.at, NY).day))], ["2026-06-01", "2026-06-02"]);
  assert.deepEqual(s.pushes.slice(0, 3).map((p) => p.name), ["Toño", "Lupe", "Toño"]);
  assert.equal(s.sent[0].headers["content-encoding"], "aes128gcm");
  assert.equal(s.pushes[0].id, ID);
});

test("opening the app again keeps today's times and never rings twice for one call", async (t) => {
  const s = setup(t);
  const { next } = await s.call("PUT", ID, good);
  assert.equal((await s.call("PUT", ID, good)).next, next);
  await s.tick();
  assert.ok((await s.call("PUT", ID, good)).next > next);
  assert.equal(s.sent.length, 1);
});

test("“call me now” rings in 10 seconds; “later” brings back the same caller in 10 minutes", async (t) => {
  const s = setup(t);
  const { next } = await s.call("PUT", ID, good);
  await s.call("POST", `${ID}/ring`);
  await s.tick();
  assert.equal(s.sent.length, 1);
  assert.equal(s.alarm, next, "the day's plan goes on");
  await s.call("POST", `${ID}/later`);
  const before = Date.now();
  await s.tick();
  assert.equal(Date.now() - before, 600e3);
  assert.equal(s.pushes[1].skit, s.pushes[0].skit);
});

test("calls stop when turned off, when the app is removed, or after 45 days unopened", async (t) => {
  const s = setup(t);
  await s.call("PUT", ID, good);
  await s.call("DELETE", ID);
  assert.equal(s.alarm, null);
  assert.equal((await s.call("GET", ID)).on, false);
  assert.equal((await s.call("POST", `${ID}/ring`)).status, 404);

  await s.call("PUT", ID, good);
  s.reply = 410;
  for (let i = 0; i < 3; i++) await s.tick();
  assert.equal((await s.call("GET", ID)).on, false);

  s.reply = 201;
  await s.call("PUT", ID, { ...good, n: 1 });
  let n = 0;
  while (s.alarm && n < 100) { await s.tick(); n++; }
  assert.ok(n >= 44 && n <= 47, `${n}`);
  assert.equal(s.m.size, 0);
});

test("a push service hiccup doesn't stop the next call", async (t) => {
  const s = setup(t);
  await s.call("PUT", ID, good);
  s.reply = 500;
  await s.tick();
  assert.ok(s.alarm > Date.now());
});

test("odd ids and a server without keys are refused", async (t) => {
  const s = setup(t);
  assert.equal((await s.call("PUT", "short", good)).status, 404);
  assert.equal((await s.call("GET", "key")).key, RFC.asPub);
  assert.equal((await calls(new Request("https://x"), {}, "key")).status, 503);
});

test("the daily voice allowance runs out and starts fresh the next day", async (t) => {
  const s = setup(t);
  const c = new Caller({ storage: { get: async (k) => s.m.get(k), put: async (k, v) => s.m.set(k, v) } }, {});
  assert.equal(await c.spend(60, 100), true);
  assert.equal(await c.spend(60, 100), false);
  assert.equal(await c.spend(40, 100), true);
  s.wait(864e5);
  assert.equal(await c.spend(60, 100), true);
});

test("a brand-new device that looks gone for a moment gets the same call a minute later", async (t) => {
  const s = setup(t);
  await s.call("PUT", ID, good);
  await s.call("POST", `${ID}/ring`);
  s.reply = 410;
  await s.tick();
  const before = Date.now();
  s.reply = 201;
  await s.tick();
  assert.equal(Date.now() - before, 60e3);
  assert.equal(s.pushes[1].skit, s.pushes[0].skit);
  assert.equal((await s.call("GET", ID)).on, true);
  assert.equal(s.m.get("cfg").gone, 0);
});

test("Skit Stocks and Know You answer calls with the same engine, and their shared files match", async (t) => {
  const s = setup(t);
  for (const w of [stocksWorker, knowWorker]) {
    const call = async (method, path, body) => (await w.fetch(new Request(`https://x/api/calls/${path}`, { method, body }), { ...s.env, APP_PASSCODE: "" }, {})).json();
    assert.equal((await call("GET", "key")).key, RFC.asPub);
    assert.equal((await call("PUT", ID, JSON.stringify(good))).on, true);
    assert.equal((await call("DELETE", ID)).on, false);
  }
  const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
  const plain = (t) => t.replace(/^const KEY = .*$/m, "").replace(/^\/\/ Same file as .*\n/m, "");
  for (const app of ["know", "stocks"]) {
    assert.equal(plain(read(`${app}/public/js/calls.js`)), plain(read("public/js/calls.js")), app);
    const sw = read(`${app}/public/sw.js`);
    for (const f of ["calls", "callui"]) assert.ok(sw.includes(`js/${f}.js`));
    assert.doesNotMatch(sw, /llamada|llamando|Spanish/);
    assert.match(read(`${app}/wrangler.jsonc`), new RegExp(`"SITE": "https://${app}.shalonely.com"`));
  }
  assert.equal(read("know/public/js/callui.js"), read("stocks/public/js/callui.js"));
});
