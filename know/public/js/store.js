// Results and settings, kept in this browser. Personality results are personal, so nothing is
// copied online unless the person asks for a save code (sync.js), and single answers never are.

const KEY = "know-you:v1";
const KEEP = 30; // results kept per test
const DEFAULTS = {
  settings: { speak: true, sounds: true, ttsSource: "auto", browserVoice: "", passcode: "" },
  results: {}, // testId → [{ at, v: { scale: score }, m?: { low, high } }], oldest first
  run: null, // the test in progress: { id, answers, seed? } — stays on this device
  cloud: {}, // { code, savedAt }
};

let saveOk = true;
const listeners = new Set();
let state = load();

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (s) return { ...structuredClone(DEFAULTS), ...s, settings: { ...DEFAULTS.settings, ...s.settings } };
  } catch { /* private mode or corrupted */ }
  return structuredClone(DEFAULTS);
}
function save(quiet = false) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); saveOk = true; } catch { saveOk = false; }
  if (!quiet) for (const fn of listeners) fn();
}
export const onSave = (fn) => listeners.add(fn);

export const settings = () => state.settings;
export function setSetting(k, v) { state.settings[k] = v; save(true); }

export const run = () => state.run;
export function setRun(r) { state.run = r; save(true); }

export const results = (id) => state.results[id] ?? [];
export const hasProgress = () => Object.values(state.results).some((r) => r.length);
export function addResult(id, r) {
  state.results = mergeResults(state.results, { [id]: [{ at: Date.now(), ...r }] });
  state.run = null;
  save();
}

/** Combine two sets of results: every sitting once, oldest first (pure). */
export function mergeResults(a, b) {
  const out = {};
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const all = new Map();
    for (const r of [...(a[id] ?? []), ...(b[id] ?? [])]) if (r && typeof r.at === "number" && r.v && typeof r.v === "object") all.set(r.at, r);
    out[id] = [...all.values()].sort((x, y) => x.at - y.at).slice(-KEEP);
  }
  return out;
}

// ── online copy ──
export const cloud = () => state.cloud;
export function setCloud(patch) { state.cloud = { ...state.cloud, ...patch }; save(true); }
export const snapshot = () => JSON.stringify({ app: "know-you", version: 1, results: state.results });
/** Merge saved results in. Returns how many were new here. */
export function mergeIn(json) {
  const s = JSON.parse(json);
  if (!s || typeof s.results !== "object" || !s.results) throw new Error("That doesn’t look like Know You results.");
  const count = () => Object.values(state.results).reduce((n, r) => n + r.length, 0);
  const before = count();
  state.results = mergeResults(state.results, s.results);
  save(true);
  return count() - before;
}

export function reset() { state.results = {}; state.run = null; state.cloud = {}; save(true); }

export function storageWorks() {
  try { localStorage.setItem(`${KEY}:probe`, "1"); localStorage.removeItem(`${KEY}:probe`); return saveOk; } catch { return false; }
}
