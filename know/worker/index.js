// Cloudflare Worker for Know You: serves the app (public/) and a small API.
// Same design as Skit Stocks' worker, without the speech checks.
//
//   GET    /api/health                    → { tts }
//   GET    /api/tts?text=…                → audio/mpeg (the bear's voice)
//   POST   /api/progress                  → results JSON → { code }   (only when someone asks for a save code)
//   GET    /api/progress/OSO-XXXXX-XXXXX  → saved results
//   PUT    /api/progress/OSO-XXXXX-XXXXX  → replace saved results
//   DELETE /api/progress/OSO-XXXXX-XXXXX  → delete them for good
//          /api/calls/…                  → calls to this device (see ../../worker/calls.js)
//
// Optional secret APP_PASSCODE: when set, API calls need header x-app-passcode.

import { calls } from "../../worker/calls.js"; // shared with Skit Spanish

export { Caller } from "../../worker/calls.js";

const TTS_MODEL = "@cf/deepgram/aura-2-en";
const TTS_VOICES = new Set(["orion", "thalia", "helena", "apollo", "arcas", "aries", "asteria", "athena", "luna", "zeus"]);
const DEFAULT_VOICE = "orion";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    // "Later" is tapped on a notification, which can’t send the passcode; the device id is the key.
    if (env.APP_PASSCODE && !/^\/api\/calls\/[^/]+\/later$/.test(url.pathname) && request.headers.get("x-app-passcode") !== env.APP_PASSCODE) {
      return json({ error: "passcode required" }, 401);
    }
    try {
      if (url.pathname.startsWith("/api/calls/")) return await calls(request, env, url.pathname.slice("/api/calls/".length));
      const pm = url.pathname.match(/^\/api\/progress(?:\/([^/]+))?$/);
      if (pm) return await progress(request, env, pm[1]);
      switch (`${request.method} ${url.pathname}`) {
        case "GET /api/health":
          return json({ tts: !!env.AI });
        case "GET /api/tts":
          return await tts(url, env, ctx);
        default:
          return json({ error: "not found" }, 404);
      }
    } catch (e) {
      console.error(e);
      return json({ error: String(e?.message ?? e) }, 500);
    }
  },
};

// ── Save codes ──
// A code is the only key to someone's results (no accounts), so it's long and random:
// 10 characters from a 31-letter alphabet without look-alikes (no 0/O, 1/I/L) ≈ 50 bits.
const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const CODE_RE = /^OSO-[2-9A-HJKMNP-Z]{5}-[2-9A-HJKMNP-Z]{5}$/;
const MAX_PROGRESS_BYTES = 256 * 1024;
const PROGRESS_TTL = 60 * 60 * 24 * 400; // kept 400 days after the last save

export function newCode(rand = crypto.getRandomValues(new Uint8Array(10))) {
  const c = [...rand].map((b) => CODE_ALPHABET[b % CODE_ALPHABET.length]).join("");
  return `OSO-${c.slice(0, 5)}-${c.slice(5)}`;
}

/** Tidy what people type: "oso 7kq2m rx4pa" → "OSO-7KQ2M-RX4PA". */
export function cleanCode(raw) {
  const c = String(raw ?? "").toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/^OSO/, "");
  return c.length === 10 ? `OSO-${c.slice(0, 5)}-${c.slice(5)}` : null;
}

async function readProgressBody(request) {
  const text = await request.text();
  if (!text || text.length > MAX_PROGRESS_BYTES) return null;
  try {
    const v = JSON.parse(text);
    return v && typeof v === "object" && v.results && typeof v.results === "object" ? text : null;
  } catch { return null; }
}

async function progress(request, env, rawCode) {
  if (!env.PROGRESS) return json({ error: "progress saving is not set up" }, 503);
  if (!rawCode) {
    if (request.method !== "POST") return json({ error: "not found" }, 404);
    const body = await readProgressBody(request);
    if (!body) return json({ error: "bad progress" }, 400);
    let code;
    for (let i = 0; i < 5; i++) {
      code = newCode();
      if (!(await env.PROGRESS.get(`p:${code}`))) break;
    }
    await env.PROGRESS.put(`p:${code}`, body, { expirationTtl: PROGRESS_TTL });
    return json({ code });
  }
  const code = cleanCode(rawCode);
  if (!code || !CODE_RE.test(code)) return json({ error: "That isn’t a save code. It looks like OSO-7KQ2M-RX4PA." }, 400);
  const key = `p:${code}`;
  if (request.method === "GET") {
    const v = await env.PROGRESS.get(key);
    if (!v) return json({ error: "No progress was found for that code. Check the letters and try again." }, 404);
    return new Response(v, { headers: { "content-type": "application/json", "cache-control": "no-store" } });
  }
  if (request.method === "PUT") {
    if (!(await env.PROGRESS.get(key))) return json({ error: "unknown code" }, 404); // codes are only made by POST
    const body = await readProgressBody(request);
    if (!body) return json({ error: "bad progress" }, 400);
    await env.PROGRESS.put(key, body, { expirationTtl: PROGRESS_TTL });
    return json({ ok: true });
  }
  if (request.method === "DELETE") {
    await env.PROGRESS.delete(key);
    return json({ ok: true });
  }
  return json({ error: "not found" }, 404);
}

async function tts(url, env, ctx) {
  const text = (url.searchParams.get("text") ?? "").trim().slice(0, 600);
  if (!text) return json({ error: "missing text" }, 400);
  const voice = TTS_VOICES.has(url.searchParams.get("voice")) ? url.searchParams.get("voice") : DEFAULT_VOICE;
  const cacheKey = new Request(`https://tts.cache/aura-2-en/${voice}/${encodeURIComponent(text)}`);
  const hit = await caches.default.match(cacheKey);
  if (hit) return hit;
  const raw = await env.AI.run(TTS_MODEL, { text, speaker: voice, encoding: "mp3" }, { returnRawResponse: true });
  if (!raw.ok) return json({ error: `tts failed (${raw.status})` }, 502);
  const res = new Response(raw.body, { headers: { "content-type": "audio/mpeg", "cache-control": "public, max-age=2592000" } });
  ctx.waitUntil(caches.default.put(cacheKey, res.clone()));
  return res;
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
