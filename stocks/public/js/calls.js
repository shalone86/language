// Same file as Skit Spanish's public/js/calls.js, with its own storage key.
// Calls from the characters, on this device: turning them on, how many a day, and between which
// hours. The server side (when to ring) is worker/calls.js; the notification is in sw.js.
// Kept apart from progress on purpose: a backup or save code must not carry one phone's calls to another.

import { settings } from "./store.js";

const KEY = "skit-stocks:calls";
export const MAX_CALLS = 10;
const DEFAULTS = { on: false, n: 3, from: 9, to: 21, id: "" };

export function config() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return { ...DEFAULTS }; }
}
function save(patch) {
  const c = { ...config(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* storage blocked */ }
  return c;
}

const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const installed = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

/** "ok" | "install" (iPhone: add to the home screen first) | "blocked" (notifications turned off) | "none" */
export function support() {
  const can = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  if (!can) return isApple() && !installed() ? "install" : "none";
  return Notification.permission === "denied" ? "blocked" : "ok";
}

const keyBytes = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const newId = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");

async function api(path, method = "GET", body) {
  const r = await fetch(`api/calls/${path}`, {
    method,
    headers: { ...(body ? { "content-type": "application/json" } : {}), ...(settings().passcode ? { "x-app-passcode": settings().passcode } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const out = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(out.error || `Calls: error ${r.status}`), { status: r.status });
  return out;
}

const within = (seconds, promise, message) => Promise.race([promise, new Promise((_, no) => setTimeout(() => no(new Error(message)), seconds * 1000))]);

async function subscription(create) {
  // "ready" never settles if the service worker couldn't install, so don't wait forever.
  const reg = await within(10, navigator.serviceWorker.ready, "The app isn’t ready for calls yet. Reload the page and try again.");
  const { key } = await api("key");
  let sub = await reg.pushManager.getSubscription();
  // A subscription made with an older key can't be used any more.
  if (sub?.options?.applicationServerKey && String(new Uint8Array(sub.options.applicationServerKey)) !== String(keyBytes(key))) { await sub.unsubscribe(); sub = null; }
  if (!sub && create) sub = await within(60, reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(key) }), "Your phone’s notification service didn’t answer. Check your connection (some Wi-Fi blocks it) and try again.");
  return sub;
}

/** Turn calls on or change them. queue: the next skits, [{ skit, name, title, flag }]. Call it from a tap. */
export async function turnOn({ n, from, to }, queue) {
  if (Notification.permission !== "granted" && (await Notification.requestPermission()) !== "granted")
    throw new Error("Calls need notifications. Allow them for this app, then try again.");
  const sub = await subscription(true);
  const id = config().id || newId();
  const r = await api(id, "PUT", { sub: sub.toJSON(), n, from, to, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, queue });
  save({ on: true, n, from, to, id });
  return r;
}

export async function turnOff() {
  const { id } = config();
  save({ on: false });
  if (id) await api(id, "DELETE");
}

/** Each time the app opens: fresh skits for the next calls (and the current time zone). Never throws. */
export async function refresh(queue) {
  const c = config();
  if (!c.on || !c.id || support() !== "ok" || Notification.permission !== "granted") return;
  try {
    const sub = await subscription(true);
    await api(c.id, "PUT", { sub: sub.toJSON(), n: c.n, from: c.from, to: c.to, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, queue });
  } catch (e) { console.warn("calls:", e.message); }
}

export const status = () => api(config().id);
export const ringNow = () => api(`${config().id}/ring`, "POST");
export const later = () => api(`${config().id}/later`, "POST");

/** Take the "is calling you" notification away once the app shows the call. */
export async function clearNotification() {
  try { for (const n of await (await navigator.serviceWorker.getRegistration())?.getNotifications({ tag: "call" }) ?? []) n.close(); } catch { /* fine */ }
}
