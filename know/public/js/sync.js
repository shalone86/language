// The optional online copy of results, under a save code (no accounts). Only made when asked for.
// Once there's a code, each new result is merged with the online copy and uploaded.

import * as S from "./store.js";

const headers = (json) => ({ ...(json ? { "content-type": "application/json" } : {}), ...(S.settings().passcode ? { "x-app-passcode": S.settings().passcode } : {}) });
const call = (path, method = "GET", body) => fetch(`api/progress${path}`, { method, headers: headers(!!body), body, cache: "no-store" });
const ok = (r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r; };
const OFFLINE = "Couldn’t reach the server. Check your connection and try again.";

let last = Promise.resolve();
/** One thing at a time, so a delete can't be undone by an upload that was still running. */
function queue(job) { const p = last.then(job); last = p.catch(() => {}); return p; }

const upload = async () => {
  const { code } = S.cloud();
  if (!code) return;
  const r = await call(`/${code}`);
  if (r.status !== 404) S.mergeIn(await ok(r).text());
  ok(await call(`/${code}`, "PUT", S.snapshot()));
  S.setCloud({ savedAt: Date.now() });
};
/** Never throws: results are safe on the device and go up next time. */
export const sync = () => queue(upload).catch((e) => console.warn("Online copy not updated", e));

export const createCode = () => queue(async () => {
  if (S.cloud().code) return;
  let r;
  try { r = ok(await call("", "POST", S.snapshot())); } catch { throw new Error(OFFLINE); }
  S.setCloud({ code: (await r.json()).code, savedAt: Date.now() });
});

export const restore = (raw) => queue(async () => {
  const c = String(raw ?? "").toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/^OSO/, "");
  if (c.length !== 10) throw new Error("A save code looks like OSO-7KQ2M-RX4PA.");
  const code = `OSO-${c.slice(0, 5)}-${c.slice(5)}`;
  let r;
  try { r = await call(`/${code}`); } catch { throw new Error(OFFLINE); }
  if (r.status === 404 || r.status === 400) throw new Error("Nothing was found for that code. Check the letters and try again.");
  if (!r.ok) throw new Error(OFFLINE);
  const added = S.mergeIn(await r.text());
  S.setCloud({ code, savedAt: Date.now() });
  await upload().catch(() => {});
  return added;
});

/** Delete the results here and the online copy. If the online copy can't be deleted, nothing is. */
export const forget = () => queue(async () => {
  const { code } = S.cloud();
  if (code) { try { ok(await call(`/${code}`, "DELETE")); } catch { throw new Error("Couldn’t delete the online copy, so nothing was deleted. Check your connection and try again."); } }
  S.reset();
});

export function startSync() {
  S.onSave(sync);
  window.addEventListener("online", sync);
  sync();
}
