// Scoring: pure functions, tested in Node.

/** Answers are 1–5 for scored items, 0/1 for moments (by position). → { people: 0–100, ease: 0–100 } */
export function scoreTest(test, answers) {
  const out = {};
  for (const scale of Object.keys(test.scales)) {
    const vals = test.items.flatMap((it, i) => (it.scale === scale ? [it.rev ? 6 - answers[i] : answers[i]] : []));
    out[scale] = Math.round(((vals.reduce((a, b) => a + b, 0) / vals.length - 1) / 4) * 100);
  }
  return out;
}

/** low / mid / high. The middle is wide on purpose: a few points either way mean little. */
export const band = (n) => (n < 40 ? "low" : n > 60 ? "high" : "mid");

export function headline(test, scores) {
  const [a, b] = Object.keys(test.scales);
  const [emoji, name, line] = test.headlines[band(scores[a])][band(scores[b])];
  return { emoji, name, line };
}

/** How the everyday moments leaned: { low, high } counts. */
export function moments(test, answers) {
  const n = { low: 0, high: 0 };
  test.items.forEach((it, i) => { if (it.moment) n[it.options[answers[i]].lean]++; });
  return n;
}

/** One sentence comparing the everyday choices with the scored answers. */
export function momentLine(test, scores, n) {
  const s = test.scales[test.main], b = band(scores[test.main]), total = n.low + n.high;
  const side = n.high > n.low ? "high" : "low", most = Math.max(n.low, n.high);
  const lean = `In the everyday situations, ${most} of ${total} choices leaned toward “${s[side].toLowerCase()}”`;
  if (b === "mid") return `${lean}, while your answers landed in the middle. It may depend on the day.`;
  return b === side ? `${lean}, which matches your answers.` : `${lean}, but your answers leaned the other way. Worth thinking about which one feels truer.`;
}

/** What changed since last time. Under 15 points is normal wobble. */
export function change(scale, before, now) {
  const d = now - before;
  if (Math.abs(d) < 15) return `${scale.name}: about the same as last time.`;
  return `${scale.name}: moved toward “${(d > 0 ? scale.high : scale.low).toLowerCase()}” since last time.`;
}

/** Offer a kind word about getting support when the answers look heavy. */
export const needsCare = (id, s) => id === "optimist" && (s.worry >= 75 || s.outlook <= 25);
