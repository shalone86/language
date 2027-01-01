// Calls: once a learner turns them on, a character "calls" 1–10 times a day to go over a skit.
// Skit Spanish, Skit Stocks and Know You all use this file (each Worker keeps its own devices and keys).
//
// Each device has one Durable Object (named by a random id that only the device knows). It keeps
// the push subscription, how many calls, between which hours and in which time zone, plus a short
// list of upcoming skits the app picked. An alarm wakes it for each call; it sends a push message
// and sets the next alarm. No accounts, no phone numbers.
//
//   GET    /api/calls/key          → { key }  (public key browsers need to subscribe)
//   PUT    /api/calls/:id          → save settings → { next }
//   GET    /api/calls/:id          → { on, next, n, from, to }
//   DELETE /api/calls/:id          → stop and forget this device
//   POST   /api/calls/:id/ring     → call in 10 seconds ("try it")
//   POST   /api/calls/:id/later    → call again in 10 minutes

import { sendPush } from "./push.js";

export const MAX_CALLS = 10;
const QUIET_AFTER_DAYS = 45; // nobody has opened the app for this long: stop calling
const GONE_LIMIT = 3; // this many "no such device" answers in a row: stop calling
const ID_RE = /^[A-Za-z0-9_-]{22,64}$/;
// Only real push services, so this can't be used to send requests to other sites.
const PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^jmt17\.google\.com$/ /* Chrome’s test builds */, /\.push\.services\.mozilla\.com$/, /\.push\.apple\.com$/, /\.notify\.windows\.com$/];

const clip = (s, n) => String(s ?? "").replace(/\s+/g, " ").trim().slice(0, n);
const int = (v, lo, hi) => (Number.isInteger(v) && v >= lo && v <= hi ? v : null);

/** Check what the app sent. Returns a clean config, or a string saying what's wrong. */
export function cleanConfig(b) {
  if (!b || typeof b !== "object") return "bad request";
  let host = "";
  try { const u = new URL(b.sub?.endpoint); if (u.protocol === "https:") host = u.hostname; } catch { /* below */ }
  if (!PUSH_HOSTS.some((re) => re.test(host))) return "unknown push service";
  if (!/^[\w-]{80,100}$/.test(b.sub.keys?.p256dh ?? "") || !/^[\w-]{16,40}$/.test(b.sub.keys?.auth ?? "")) return "bad keys";
  const n = int(b.n, 1, MAX_CALLS), from = int(b.from, 0, 23), to = int(b.to, 1, 24);
  if (n === null) return `choose 1 to ${MAX_CALLS} calls a day`;
  if (from === null || to === null || to - from < 2) return "choose at least two hours for calls";
  try { new Intl.DateTimeFormat("en", { timeZone: b.tz }); } catch { return "unknown time zone"; }
  if (!b.tz) return "unknown time zone";
  const queue = (Array.isArray(b.queue) ? b.queue : []).slice(0, 20)
    .map((q) => ({ skit: clip(q?.skit, 60), name: clip(q?.name, 40), title: clip(q?.title, 80), flag: clip(q?.flag, 8) }))
    .filter((q) => /^[\w-]+$/.test(q.skit) && q.name);
  if (!queue.length) return "no skits";
  return { sub: { endpoint: String(b.sub.endpoint).slice(0, 1000), keys: { p256dh: b.sub.keys.p256dh, auth: b.sub.keys.auth } }, n, from, to, tz: b.tz, queue };
}

// ───────────────────────── when to call ─────────────────────────

/** The date and minute of the day on a clock in that time zone. */
export function wall(ms, tz) {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    .formatToParts(ms).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute };
}

/** The moment a clock in that time zone shows this day and minute (right through clock changes). */
export function atWall(day, min, tz) {
  const want = Date.parse(`${day}T00:00:00Z`) + min * 60000;
  let t = want;
  for (let i = 0; i < 2; i++) {
    const w = wall(t, tz);
    t += want - (Date.parse(`${w.day}T00:00:00Z`) + w.min * 60000);
  }
  return t;
}

const nextDay = (day, k) => new Date(Date.parse(`${day}T12:00:00Z`) + k * 864e5).toISOString().slice(0, 10);

/** 0..1, always the same for the same text (so saving settings again doesn't move today's calls). */
function chance(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 0x01000193);
  h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12;
  return (h >>> 0) / 2 ** 32;
}

/** The minutes of one day to call at: the hours are cut into n equal parts, one surprise time in each. */
export function dayPlan(day, { n, from, to, seed = "" }) {
  const part = ((to - from) * 60) / n;
  return Array.from({ length: n }, (_, k) => Math.floor(from * 60 + part * (k + 0.1 + 0.8 * chance(`${seed}|${day}|${k}`))));
}

/** The first call after a moment. */
export function nextCall(after, cfg) {
  const { day } = wall(after, cfg.tz);
  for (let d = 0; d < 3; d++) {
    const on = nextDay(day, d);
    for (const m of dayPlan(on, cfg)) {
      const t = atWall(on, m, cfg.tz);
      if (t > after) return t;
    }
  }
  return after + 864e5;
}

// ───────────────────────── the Durable Object ─────────────────────────

export class Caller {
  constructor(state, env) {
    this.store = state.storage;
    this.env = env;
  }

  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/budget") return json({ ok: await this.spend(+url.searchParams.get("chars"), +url.searchParams.get("limit")) });
    const action = url.pathname.slice(1);
    const now = Date.now();
    const cfg = await this.store.get("cfg");

    if (request.method === "PUT") {
      const c = cleanConfig(await request.json().catch(() => null));
      if (typeof c === "string") return json({ error: c }, 400);
      const next = { ...c, id: url.searchParams.get("id"), seed: cfg?.seed ?? crypto.randomUUID(), turn: 0, seen: now, extra: cfg?.extra ?? null, last: cfg?.last ?? null };
      next.next = nextCall(Math.max(now, cfg?.rang ?? 0), next);
      next.rang = cfg?.rang ?? 0;
      await this.save(next);
      return json({ on: true, next: next.next });
    }
    if (!cfg) return json({ on: false }, request.method === "POST" ? 404 : 200);
    if (request.method === "GET") return json({ on: true, next: cfg.next, n: cfg.n, from: cfg.from, to: cfg.to });
    if (request.method === "DELETE") { await this.forget(); return json({ on: false }); }
    if (request.method === "POST" && (action === "ring" || action === "later")) {
      const at = now + (action === "ring" ? 10e3 : 600e3);
      await this.save({ ...cfg, extra: { at, again: action === "later" } });
      return json({ at });
    }
    return json({ error: "not found" }, 404);
  }

  async save(cfg) {
    await this.store.put("cfg", cfg);
    await this.store.setAlarm(Math.min(cfg.next, cfg.extra?.at ?? Infinity));
  }

  async forget() {
    await this.store.deleteAlarm();
    await this.store.deleteAll();
  }

  async alarm() {
    const cfg = await this.store.get("cfg");
    if (!cfg) return;
    const now = Date.now();
    if (now - cfg.seen > QUIET_AFTER_DAYS * 864e5) return this.forget();
    const extra = cfg.extra && cfg.extra.at <= now + 1000;
    const due = cfg.next <= now + 1000;
    if (!extra && !due) return this.save(cfg);

    // "Later" brings back the same caller; anything else takes the next skit on the list.
    const again = extra && cfg.extra.again && cfg.last;
    const who = again ? cfg.last : cfg.queue[cfg.turn % cfg.queue.length];
    // Save the next alarm before sending, so an error can never ring the same call twice.
    await this.save({
      ...cfg, last: who, turn: again ? cfg.turn : cfg.turn + 1, extra: extra ? null : cfg.extra,
      ...(due ? { rang: cfg.next, next: nextCall(Math.max(now, cfg.next), cfg) } : {}),
    });
    const status = await this.push(cfg, { type: "call", id: cfg.id, ...who, at: now });
    const gone = status === 404 || status === 410 ? (cfg.gone ?? 0) + 1 : 0;
    if (gone >= GONE_LIMIT) return this.forget(); // app removed or notifications turned off
    if (gone === (cfg.gone ?? 0)) return;
    // A device that signed up moments ago can look "gone" for a little while: try the same call again.
    const saved = await this.store.get("cfg");
    if (saved) await this.save({ ...saved, gone, extra: gone ? { at: now + 60e3, again: true } : saved.extra });
  }

  async push(cfg, payload) {
    try {
      return await sendPush(cfg.sub, payload, { publicKey: this.env.VAPID_PUBLIC, privateKey: this.env.VAPID_PRIVATE, subject: this.env.SITE /* push services want a contact: the site itself */ });
    } catch (e) {
      console.error("push failed", String(e?.message ?? e));
      return 0;
    }
  }

  /** A daily allowance (used for the paid voices, see tts() in index.js): may we spend this much more today? */
  async spend(amount, limit) {
    const day = new Date(Date.now()).toISOString().slice(0, 10);
    const b = (await this.store.get("budget")) ?? {};
    const used = b.day === day ? b.used : 0;
    if (!(amount > 0) || used + amount > limit) return false;
    await this.store.put("budget", { day, used: used + amount });
    return true;
  }
}

/** Routes under /api/calls. */
export async function calls(request, env, path) {
  if (!env.CALLS || !env.SITE || !env.VAPID_PUBLIC || !env.VAPID_PRIVATE) return json({ error: "calls are not set up" }, 503);
  if (path === "key" && request.method === "GET") return json({ key: env.VAPID_PUBLIC });
  const [id, action = ""] = path.split("/");
  if (!ID_RE.test(id)) return json({ error: "not found" }, 404);
  const body = request.method === "PUT" ? (await request.text()).slice(0, 8000) : undefined;
  return env.CALLS.get(env.CALLS.idFromName(id)).fetch(`https://caller/${action}?id=${id}`, { method: request.method, body });
}

const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });
