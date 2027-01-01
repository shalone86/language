// Offline support (same strategy as articulation): network first for the app so updates show
// right away, cache first for fonts and voice clips. Speech checks always need the network.

const VERSION = "v17";
const SHELL = `shell-${VERSION}`;
const RUNTIME = "runtime-v2";

const ASSETS = [
  "./", "index.html", "manifest.webmanifest", "apple-touch-icon.png",
  "icons/logo.png", "icons/banner.webp", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "css/app.css",
  "js/app.js", "js/api.js", "js/audio.js", "js/calls.js", "js/judge.js", "js/progress.js", "js/review.js", "js/score.js", "js/sound.js", "js/store.js", "js/sync.js", "js/tts.js", "js/wav.js",
  "js/data/skits.js", "js/data/dialects.js", "js/data/skits/es.js", "js/data/skits/co.js", "js/data/skits/ar.js", "js/data/skits/pe.js", "js/data/skits/cl.js", "js/data/skits/pr.js", "js/data/skits/build.js", "js/data/skits/mx1.js", "js/data/skits/mx2.js", "js/data/skits/mx3.js", "js/data/skits/mx4.js", "js/data/skits/mx-vida1.js", "js/data/skits/mx-vida2.js", "js/data/skits/mx-vida3.js", "js/data/skits/mx-vida4.js", "js/pick.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== SHELL && k !== RUNTIME).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function networkFirst(req) {
  const cache = await caches.open(SHELL);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch {
    return (await cache.match(req, { ignoreSearch: true })) ?? (await cache.match("index.html")) ?? Response.error();
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(RUNTIME);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  // A clip that only stands in for an accent voice isn't kept, so the real one can replace it.
  if ((res.ok && !res.headers.get("x-voice-standin")) || res.type === "opaque") cache.put(req, res.clone());
  return res;
}

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.endsWith("/api/tts")) return e.respondWith(cacheFirst(req));
  if (url.origin === location.origin && url.pathname.includes("/api/")) return;
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return e.respondWith(cacheFirst(req));
  if (url.origin === location.origin) e.respondWith(networkFirst(req));
});

// ───────────────────────── calls ─────────────────────────
// The server sends a push message when a character "calls" (worker/calls.js). Browsers only allow a
// notification here; tapping it opens the ringing screen (#/llamada/<skit> in app.js).

const callUrl = (d) => new URL(`./#/llamada/${d.skit}`, self.registration.scope).href;

self.addEventListener("push", (e) => {
  let d = null;
  try { d = e.data?.json(); } catch { /* not ours */ }
  if (d?.type !== "call") d = { skit: "", name: "Skit Spanish", title: "¿Practicamos?", flag: "📞" };
  e.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of open) if (c.visibilityState === "visible") c.postMessage({ type: "call", ...d });
    await self.registration.showNotification(`📞 ${d.name} te está llamando`, {
      body: `${d.flag} ${d.title}. Tap to answer.`,
      tag: "call", renotify: true, requireInteraction: true,
      icon: "icons/icon-192.png", badge: "icons/maskable-192.png",
      vibrate: [500, 250, 500, 250, 500, 800, 500, 250, 500, 250, 500],
      actions: [{ action: "answer", title: "📞 Contestar" }, ...(d.id ? [{ action: "later", title: "⏰ En 10 minutos" }] : [])],
      data: d,
    });
  })());
});

self.addEventListener("notificationclick", (e) => {
  const d = e.notification.data ?? {};
  e.notification.close();
  if (e.action === "later" && d.id) return e.waitUntil(fetch(`api/calls/${d.id}/later`, { method: "POST" }).catch(() => {}));
  e.waitUntil((async () => {
    const url = d.skit ? callUrl(d) : self.registration.scope;
    const open = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (open.length) {
      const c = await open[0].focus().catch(() => open[0]);
      c.postMessage({ type: "answer", ...d });
      return;
    }
    await self.clients.openWindow(url);
  })());
});
