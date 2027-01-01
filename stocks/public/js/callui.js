// The call screens in English: the settings panel and the ringing screen.
// Know You and Skit Stocks each have a copy of this file and calls.js (a test keeps them the same).
// The call itself belongs to each app.

import * as Calls from "./calls.js";
import { sfx } from "./sound.js";

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
const buzz = (p) => { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(p); };

let ringing = null;
export function stopRinging() {
  if (ringing === null) return;
  clearInterval(ringing);
  ringing = null;
  buzz(0);
}

/**
 * The ringing screen. who: { kind, face (html), badge, name, about, tip (html) }
 * onYes runs inside the tap, so sound and the mic are allowed to start.
 */
export function ring(app, who, { onYes, onEnd, toast }) {
  stopRinging();
  Calls.clearNotification();
  app.innerHTML = `
    <section class="call" aria-label="Incoming call">
      <p class="call-kind">📞 ${esc(who.kind)}</p>
      <div class="call-face" aria-hidden="true"><span>${who.face}</span><i>${esc(who.badge)}</i></div>
      <h1>${esc(who.name)}</h1>
      <p class="call-sub">is calling you…</p>
      <p class="call-about"><b>${esc(who.about)}</b></p>
      <div class="call-btns">
        <button type="button" class="call-btn no" data-call="no" data-own-sound><span aria-hidden="true">📵</span>Not now</button>
        ${Calls.config().on ? `<button type="button" class="call-btn wait" data-call="later"><span aria-hidden="true">⏰</span>In 10 min</button>` : ""}
        <button type="button" class="call-btn yes" data-call="yes" data-own-sound><span aria-hidden="true">📞</span>Answer</button>
      </div>
      <p class="call-tip small">${who.tip}</p>
    </section>`;
  const until = Date.now() + 45000;
  const once = () => { if (!app.querySelector(".call") || Date.now() > until) return stopRinging(); sfx.ring(); buzz([400, 200, 400]); };
  ringing = setInterval(once, 2600);
  once();
  const on = (k, fn) => app.querySelector(`[data-call=${k}]`)?.addEventListener("click", fn);
  on("yes", () => { stopRinging(); onYes(); });
  on("no", () => { stopRinging(); sfx.hangup(); onEnd(); });
  on("later", async () => {
    stopRinging();
    try { await Calls.later(); toast(`${who.name} will call back in 10 minutes ✓`); } catch (e) { toast(e.message, 4000); }
    onEnd();
  });
}

const hourName = (h) => new Date(2000, 0, 1, h % 24).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

/** The settings panel. o: { app, blurb, caller, code, queue(), toast } */
export function panel(box, o) {
  const c = Calls.config(), can = Calls.support();
  const hours = (a, b, cur) => Array.from({ length: b - a + 1 }, (_, i) => a + i).map((h) => `<option value="${h}" ${h === cur ? "selected" : ""}>${h === 24 ? "midnight" : hourName(h)}</option>`).join("");
  const head = `<h2>📞 Calls</h2><p class="small">${esc(o.blurb)}</p>`;
  if (can === "install") {
    box.innerHTML = `${head}<div class="note"><b>On iPhone and iPad, add the app to your home screen first:</b>
      <ol class="small"><li>In Safari, tap the <b>Share</b> button.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Open <b>${esc(o.app)}</b> from the home screen and come back to this page.</li></ol>
      <p class="small">The home-screen app starts fresh. ${o.code ? `To bring your things along, type your save code there: <b class="code">${esc(o.code)}</b>` : "To bring your things along, get a save code here first."}</p>
      <p class="muted small">Needs iOS 16.4 or newer.</p></div>`;
    return;
  }
  if (can === "none") {
    box.innerHTML = `${head}<p class="note small">This browser can’t receive calls. Try Chrome, Edge, Firefox or Safari in a normal window.</p>`;
    return;
  }
  box.innerHTML = `${head}
    ${can === "blocked" ? `<p class="note warn small">⚠️ Notifications are blocked for this app. Allow them in your browser or phone settings, then reload this page.</p>` : ""}
    <label class="field"><span>Calls a day: <b class="calls-n" id="calls-n">${c.n}</b></span>
      <input type="range" id="calls-range" min="1" max="${Calls.MAX_CALLS}" step="1" value="${c.n}" aria-describedby="calls-n"></label>
    <div class="row hours"><label class="field">Not before <select id="calls-from">${hours(5, 21, c.from)}</select></label>
      <label class="field">Not after <select id="calls-to">${hours(8, 24, c.to)}</select></label></div>
    <div class="row">
      ${c.on ? `<button type="button" class="btn small primary" id="calls-try">📞 Call me now</button><button type="button" class="btn small" id="calls-off">Turn calls off</button>`
      : `<button type="button" class="btn primary" id="calls-on" ${can === "blocked" ? "disabled" : ""}>📞 Turn calls on</button>`}
    </div>
    <p class="muted small" id="calls-next" role="status">${c.on ? "…" : "They ring as a notification, at surprise times spread over the day."}</p>`;
  const $ = (id) => box.querySelector(`#${id}`);
  const say = (t) => { const el = $("calls-next"); if (el) el.textContent = t; };
  const nextText = (r) => (r.next ? `✓ On. Next call around ${new Date(r.next).toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" })}.` : "");
  const apply = async (first) => {
    const v = { n: +$("calls-range").value, from: +$("calls-from").value, to: +$("calls-to").value };
    if (v.to - v.from < 2) return say("Choose at least two hours between the first and the last call.");
    say(first ? "Setting up… the first time can take up to a minute." : "Saving…");
    try {
      const r = await Calls.turnOn(v, o.queue());
      if (first) { panel(box, o); o.toast(`${o.caller} will call you ${v.n === 1 ? "once" : `${v.n} times`} a day ✓`); } else say(nextText(r));
    } catch (e) { say(e.message); }
  };
  $("calls-range").addEventListener("input", () => { $("calls-n").textContent = $("calls-range").value; });
  for (const id of ["calls-range", "calls-from", "calls-to"]) $(id).addEventListener("change", () => { if (Calls.config().on) apply(false); });
  $("calls-on")?.addEventListener("click", () => apply(true));
  $("calls-off")?.addEventListener("click", async () => { await Calls.turnOff().catch(() => {}); panel(box, o); o.toast("Calls are off"); });
  $("calls-try")?.addEventListener("click", async () => {
    try { await Calls.ringNow(); say("Calling you in about 10 seconds. Lock your phone or switch apps to see how it looks."); }
    catch (e) { say(e.status === 404 ? "Calls had stopped on this device. Turn them off and on again." : e.message); }
  });
  if (c.on) Calls.status().then((r) => {
    if (r.on) return say(nextText(r));
    say("Calls had stopped on this device. Setting them up again…");
    return apply(false);
  }).catch(() => say("Couldn’t reach the server to check your next call."));
}

/** A push arrived, or its notification was tapped, while the app is open. busy(): in the middle of something. */
export function listen(busy, open) {
  navigator.serviceWorker?.addEventListener("message", ({ data: d }) => {
    if (!d?.skit || (d.type !== "call" && d.type !== "answer")) return;
    if (d.type === "call" && busy()) return; // the notification is enough
    open(d.skit);
  });
}
