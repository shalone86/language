import { test } from "node:test";
import assert from "node:assert/strict";
import { pickNext, dailyOrder, seeded } from "../public/js/pick.js";

const pool = [
  { id: "a", type: "comida" }, { id: "b", type: "amigos" }, { id: "c", type: "comida" }, { id: "d", type: "calle" },
];
const prog = (m) => (id) => m[id] ?? { plays: 0, rounds: 0 };
const first = () => 0;

test("never-played skits come first", () => {
  const p = prog({ a: { plays: 1, rounds: 1 }, b: { plays: 2, rounds: 1 }, c: { plays: 1, rounds: 1 } });
  assert.equal(pickNext(pool, p, { rand: first }).id, "d");
});

test("then the fewest rounds, then the fewest plays", () => {
  const p = prog({ a: { plays: 3, rounds: 3 }, b: { plays: 2, rounds: 1 }, c: { plays: 1, rounds: 1 }, d: { plays: 5, rounds: 2 } });
  assert.equal(pickNext(pool, p, { rand: first }).id, "c");
});

test("a different type from the last one, when two are equally fresh", () => {
  const p = prog({});
  for (let i = 0; i < 20; i++) assert.notEqual(pickNext(pool, p, { lastType: "comida" }).type, "comida");
});

test("never the skit you just finished (unless it's the only one)", () => {
  const p = prog({ a: { plays: 0, rounds: 0 } });
  for (let i = 0; i < 20; i++) assert.notEqual(pickNext(pool, p, { after: "a" }).id, "a");
  assert.equal(pickNext([pool[0]], p, { after: "a" }).id, "a");
});

test("a heavy user cycles through every skit before repeating", () => {
  const big = Array.from({ length: 20 }, (_, i) => ({ id: `s${i}`, type: ["comida", "amigos", "calle", "compras", "diario"][i % 5] }));
  const m = {};
  const seen = new Set();
  let last = null;
  for (let k = 0; k < 20; k++) {
    const s = pickNext(big, prog(m), { after: last?.id, lastType: last?.type });
    assert.ok(!seen.has(s.id), `repeated ${s.id} after ${k}`);
    seen.add(s.id);
    m[s.id] = { plays: 1, rounds: 1 };
    last = s;
  }
  assert.equal(seen.size, 20);
});

test("the daily order is stable within a day and changes between days", () => {
  const ids = Array.from({ length: 10 }, (_, i) => i);
  assert.deepEqual(dailyOrder(ids, "2026-11-22"), dailyOrder(ids, "2026-11-22"));
  assert.notDeepEqual(dailyOrder(ids, "2026-11-22"), dailyOrder(ids, "2026-11-23"));
  assert.deepEqual([...dailyOrder(ids, "x")].sort((a, b) => a - b), ids);
  assert.ok(seeded("a")() !== seeded("b")());
});
