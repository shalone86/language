import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { TESTS, ANSWERS } from "../public/js/data/tests.js";
import { scoreTest, band, headline, moments, momentLine, change, needsCare } from "../public/js/score.js";
import { AREAS, TILES, buildPuzzles, scorePuzzles, strengths } from "../public/js/puzzles.js";
import { CHECKINS, FEELINGS, FOLLOW_UP } from "../public/js/data/checkins.js";
import { mergeResults } from "../public/js/store.js";
import worker from "../worker/index.js";

const B = ["low", "mid", "high"];
const all = (t, fn) => t.items.map((it, i) => (it.moment ? 0 : fn(it, i)));

test("every test is balanced and has words for every possible result", () => {
  for (const t of TESTS) {
    const keys = Object.keys(t.scales);
    assert.equal(keys.length, 2);
    for (const k of keys) {
      const items = t.items.filter((i) => i.scale === k), rev = items.filter((i) => i.rev).length;
      assert.ok(items.length >= 6, `${t.id}.${k}`);
      assert.ok(Math.abs(items.length - 2 * rev) <= 2, `${t.id}.${k}: ${rev} of ${items.length} reversed`);
      for (const b of B) { const a = t.advice[k][b]; for (const f of ["means", "good", "watch"]) assert.ok(a[f].length > 20); assert.equal(a.tries.length, 2); }
    }
    for (const a of B) for (const b of B) assert.equal(t.headlines[a][b].length, 3);
    for (const m of t.items.filter((i) => i.moment)) assert.deepEqual(m.options.map((o) => o.lean), ["low", "high"]);
    assert.equal(new Set(t.items.map((i) => i.text)).size, t.items.length);
  }
});

test("scoring: the far ends are 0 and 100, all-middle is 50, reversed items count backwards", () => {
  for (const t of TESTS) for (const [k, other] of [Object.keys(t.scales), Object.keys(t.scales).reverse()]) {
    const s = scoreTest(t, all(t, (i) => ((i.scale === k) !== i.rev ? 5 : 1)));
    assert.equal(s[k], 100);
    assert.equal(s[other], 0);
    assert.equal(scoreTest(t, all(t, () => 3))[k], 50);
  }
});

test("saying the same thing to everything never gives a strong result", () => {
  for (const t of TESTS) for (let a = 1; a <= ANSWERS.length; a++) for (const v of Object.values(scoreTest(t, all(t, () => a)))) assert.ok(v >= 25 && v <= 75, `${t.id} ${a}: ${v}`);
});

test("results: bands, headlines, everyday moments and changes", () => {
  assert.deepEqual([0, 39, 40, 60, 61, 100].map(band), ["low", "low", "mid", "mid", "high", "high"]);
  const t = TESTS[0];
  assert.equal(headline(t, { people: 20, ease: 80 }).name, "The Campfire Type");
  assert.deepEqual(moments(t, all(t, () => 3)), { low: 3, high: 0 });
  assert.match(momentLine(t, { people: 20 }, { low: 3, high: 0 }), /matches/);
  assert.match(momentLine(t, { people: 90 }, { low: 2, high: 1 }), /2 of 3 .* other way/);
  assert.match(change(t.scales.people, 50, 60), /about the same/);
  assert.match(change(t.scales.people, 50, 30), /time alone/);
  const by = (id) => TESTS.find((x) => x.id === id);
  assert.ok(needsCare(by("optimist"), { worry: 80, outlook: 60 }) && !needsCare(by("optimist"), { worry: 60, outlook: 60 }) && !needsCare(by("loner"), {}));
  assert.ok(needsCare(by("stress"), { pressure: 80 }) && !needsCare(by("stress"), { pressure: 50, temper: 90 }));
});

test("puzzles: 2,000 runs all have 16 fair puzzles with one right answer", () => {
  for (let seed = 0; seed < 2000; seed++) {
    const ps = buildPuzzles(seed * 7919);
    assert.equal(ps.length, 16);
    for (const a of Object.keys(AREAS)) assert.equal(ps.filter((p) => p.area === a).length, 4);
    for (const p of ps) {
      if (p.kind === "tap") { assert.equal(new Set(p.seq).size, p.seq.length); assert.ok(p.seq.every((k) => TILES[k])); assert.deepEqual(p.answer, p.back ? [...p.seq].reverse() : p.seq); continue; }
      assert.equal(p.options.length, 4, `${seed}: ${p.q}`);
      assert.equal(new Set(p.options.map((o) => JSON.stringify(o))).size, 4, `${seed}: ${p.q} ${JSON.stringify(p.options)}`);
      assert.ok(p.answer >= 0 && p.answer < 4);
      assert.ok(p.q && p.why);
      if (p.grid) assert.ok(p.grid.length === 8 && [...p.grid, ...p.options].every((c) => c.n >= 1 && c.n <= 7 && c.d % 45 === 0));
    }
  }
});

test("puzzles: number answers are really right, worked out another way", () => {
  for (let seed = 0; seed < 300; seed++) {
    const [buy, seq, sale, paint] = buildPuzzles(seed).slice(12), got = (p) => parseInt(p.options[p.answer].toString().replace("$", ""), 10), n = (p) => p.q.match(/\d+/g).map(Number);
    { const [price, many, bill] = n(buy); assert.equal(got(buy), bill - price * many); }
    { const [a, b, c, d] = n(seq); assert.equal(got(seq), d + (d - c) + (c - b - (b - a))); }
    { const [was, off] = n(sale); assert.ok(Math.abs(got(sale) - was * (1 - off / 100)) < 1e-9); }
    { const [w, h, more] = n(paint); assert.equal(got(paint), (w * h) / more); }
  }
});

test("puzzles: the same seed gives the same run; another seed doesn't", () => {
  assert.deepEqual(buildPuzzles(5), buildPuzzles(5));
  assert.notDeepEqual(buildPuzzles(5), buildPuzzles(6));
  const ps = buildPuzzles(5);
  assert.deepEqual(scorePuzzles(ps, ps.map(() => true)), { patterns: 4, words: 4, memory: 4, numbers: 4 });
  assert.deepEqual(strengths({ patterns: 4, words: 2, memory: 4, numbers: 1 }), { even: false, top: ["patterns", "memory"], grow: ["numbers"] });
  assert.ok(strengths({ patterns: 2, words: 2, memory: 2, numbers: 2 }).even);
});

test("merging results keeps every sitting once, in order, and ignores junk", () => {
  const r = (at) => ({ at, v: { people: 1 } });
  assert.deepEqual(mergeResults({ loner: [r(2), r(3)] }, { loner: [r(1), r(3), { at: "x" }, null], brain: [r(9)] }), { loner: [r(1), r(2), r(3)], brain: [r(9)] });
});

test("save codes: make, read, replace, delete; a deleted code can't come back", async () => {
  const m = new Map(), env = { PROGRESS: { get: async (k) => m.get(k) ?? null, put: async (k, v) => void m.set(k, v), delete: async (k) => void m.delete(k) } };
  const call = (method, path = "", body) => worker.fetch(new Request(`https://x/api/progress${path}`, { method, body }), env, {});
  const body = JSON.stringify({ results: { loner: [] } });
  assert.equal((await call("POST", "", '{"results":null}')).status, 400);
  const { code } = await (await call("POST", "", body)).json();
  assert.match(code, /^OSO-.{5}-.{5}$/);
  assert.equal(await (await call("GET", `/${code}`)).text(), body);
  assert.equal((await call("PUT", `/${code}`, body)).status, 200);
  assert.equal((await call("DELETE", `/${code}`)).status, 200);
  assert.equal((await call("GET", `/${code}`)).status, 404);
  assert.equal((await call("PUT", `/${code}`, body)).status, 404);
  assert.equal(m.size, 0);
});

test("offline: every file the service worker lists exists, and every script is listed", () => {
  const sw = readFileSync(new URL("../public/sw.js", import.meta.url), "utf8"), files = [...sw.match(/ASSETS = \[([\s\S]*?)\]/)[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
  for (const f of files) assert.ok(existsSync(new URL(`../public/${f === "./" ? "index.html" : f}`, import.meta.url)), f);
  for (const f of ["app", "api", "puzzles", "score", "sound", "store", "sync", "tts", "calls", "callui", "data/tests", "data/tests2", "data/checkins"]) assert.ok(files.includes(`js/${f}.js`), f);
});

test("check-ins: enough for a day of calls, each complete and about a real test", () => {
  assert.ok(CHECKINS.length >= 12);
  assert.equal(new Set(CHECKINS.map((c) => c.id)).size, CHECKINS.length);
  for (const c of CHECKINS) {
    assert.match(c.id, /^[\w-]+$/);
    assert.ok(!c.test || TESTS.some((t) => t.id === c.test), c.id);
    assert.ok(c.options.length >= 2 && c.bye && c.title.length <= 80 && c.emoji.length <= 8, c.id);
  }
  for (const o of [...CHECKINS.flatMap((c) => c.options), ...FEELINGS, ...FOLLOW_UP]) assert.ok(o.length === 2 && o[1].length > 10);
  for (const t of TESTS) assert.ok(CHECKINS.filter((c) => c.test === t.id).length >= 3, t.id);
});
