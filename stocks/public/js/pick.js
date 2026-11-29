// Choosing what to practice next, so a heavy user keeps getting fresh scenes. Pure functions.

/** Seeded random numbers (same seed → same sequence). */
export function seeded(seed) {
  let a = 0;
  for (const ch of String(seed)) a = (Math.imul(a ^ ch.charCodeAt(0), 2654435761) + 1) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(list, rand = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** The same order all day, a new order tomorrow (so the grid feels fresh but doesn't jump around). */
export const dailyOrder = (list, day, salt = "") => shuffle(list, seeded(`${day}|${salt}`));

/**
 * The next skit to play from a pool. Never-played skits first, then the fewest rounds done,
 * then the fewest plays; a different type from the last one when possible; never the skit you
 * just finished; random among equals.
 * progress(id) → { plays, rounds }.
 */
export function pickNext(pool, progress, { after = null, lastType = null, rand = Math.random } = {}) {
  const options = pool.length > 1 ? pool.filter((s) => s.id !== after) : pool;
  if (!options.length) return null;
  const key = (s) => {
    const p = progress(s.id) ?? {};
    return [(p.plays ?? 0) > 0 ? 1 : 0, p.rounds ?? 0, p.plays ?? 0, s.type === lastType ? 1 : 0];
  };
  const cmp = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
  const keyed = options.map((s) => ({ s, k: key(s) }));
  // Rank by freshness first; the type rule only breaks ties between equally fresh skits.
  keyed.sort((x, y) => cmp(x.k, y.k));
  const best = keyed.filter((x) => cmp(x.k, keyed[0].k) === 0).map((x) => x.s);
  return best[Math.floor(rand() * best.length)];
}
