// Web Push without a library: message encryption (RFC 8291, aes128gcm) and the VAPID signature
// (RFC 8292), using WebCrypto. test/calls.test.js checks it against the RFC's own example.

const enc = new TextEncoder();

export const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export function unb64u(s) {
  const bin = atob(String(s).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}
const concat = (...parts) => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
};

async function hkdf(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, key, length * 8));
}

/** Public (raw, base64url) + private (d, base64url) → a JWK WebCrypto can import. */
export function jwk(pub, d) {
  const raw = unb64u(pub);
  return { kty: "EC", crv: "P-256", x: b64u(raw.slice(1, 33)), y: b64u(raw.slice(33, 65)), d, ext: true };
}

/** Encrypt text for one browser. `fixed` (sender keys and salt) is only for tests. */
export async function encrypt(text, { p256dh, auth }, fixed) {
  const ec = { name: "ECDH", namedCurve: "P-256" };
  const uaPub = unb64u(p256dh);
  const keys = fixed?.keys ?? await crypto.subtle.generateKey(ec, true, ["deriveBits"]);
  const asPub = new Uint8Array(await crypto.subtle.exportKey("raw", keys.publicKey));
  const salt = fixed?.salt ?? crypto.getRandomValues(new Uint8Array(16));
  const peer = await crypto.subtle.importKey("raw", uaPub, ec, false, []);
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: peer }, keys.privateKey, 256));
  const ikm = await hkdf(unb64u(auth), shared, concat(enc.encode("WebPush: info\0"), uaPub, asPub), 32);
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const aes = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const sealed = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, aes, concat(enc.encode(text), new Uint8Array([2]))));
  // salt | record size (4096) | key length | sender public key | ciphertext
  return concat(salt, new Uint8Array([0, 0, 16, 0, asPub.length]), asPub, sealed);
}

/** The Authorization header that tells the push service who we are. */
export async function vapidHeader(endpoint, { publicKey, privateKey, subject }, now = Date.now()) {
  const part = (o) => b64u(enc.encode(JSON.stringify(o)));
  const body = `${part({ typ: "JWT", alg: "ES256" })}.${part({ aud: new URL(endpoint).origin, exp: Math.floor(now / 1000) + 12 * 3600, sub: subject })}`;
  const key = await crypto.subtle.importKey("jwk", jwk(publicKey, privateKey), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, enc.encode(body));
  return `vapid t=${body}.${b64u(sig)}, k=${publicKey}`;
}

/** Send one message. Returns the push service's HTTP status (404/410 = this device is gone). */
export async function sendPush(sub, payload, vapid, { ttl = 600 } = {}) {
  const r = await fetch(sub.endpoint, {
    method: "POST",
    headers: {
      authorization: await vapidHeader(sub.endpoint, vapid),
      "content-encoding": "aes128gcm",
      "content-type": "application/octet-stream",
      ttl: String(ttl), // a call that couldn't be delivered in 10 minutes is dropped, not delivered late
      urgency: "high",
      topic: "call", // a newer call replaces one still waiting
    },
    body: await encrypt(JSON.stringify(payload), sub.keys),
  });
  if (!r.ok) console.warn("push refused", r.status, (await r.text().catch(() => "")).slice(0, 200));
  return r.status;
}
