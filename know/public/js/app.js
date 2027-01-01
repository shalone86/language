// Know You by Polar World: short tests, with a bear for a teacher who explains what the answers mean.

import { TESTS, ANSWERS, testById } from "./data/tests.js";
import { CHECKINS, FEELINGS, FOLLOW_UP, checkinById } from "./data/checkins.js";
import { scoreTest, band, headline, moments, momentLine, change, needsCare } from "./score.js";
import { AREAS, TILES, buildPuzzles, scorePuzzles, strengths } from "./puzzles.js";
import { speak, stop, prefetch, browserVoices } from "./tts.js";
import { sfx, installClickSounds } from "./sound.js";
import { startSync, createCode, restore, forget } from "./sync.js";
import * as Calls from "./calls.js";
import { ring, panel, listen, stopRinging } from "./callui.js";
import * as S from "./store.js";

const app = document.getElementById("app");
const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (sel) => app.querySelector(sel);
const on = (sel, fn) => app.querySelectorAll(sel).forEach((el) => el.addEventListener("click", () => fn(el)));
const list = (a) => (a.length < 3 ? a.join(" and ") : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const BRAIN = {
  id: "brain", emoji: "🧠", title: "What is my brain good at?", sub: "Patterns, words, memory and numbers",
  intro: "Sixteen puzzles, no timer. Some are easy and some are tricky on purpose. After each one I show you the trick behind it.",
};
const ALL = [...TESTS, BRAIN];
const metaOf = (id) => ALL.find((t) => t.id === id);
const countOf = (id) => (id === "brain" ? "16 puzzles · about 7 minutes" : `${testById(id).items.length} questions · about 3 minutes`);

const BEAR = `<svg class="bear" viewBox="144 74 224 226" aria-hidden="true"><g stroke="#1b2a4a" stroke-width="10" fill="#fff"><circle cx="186" cy="114" r="30"/><circle cx="326" cy="114" r="30"/><circle cx="256" cy="196" r="96"/></g><g fill="#1b2a4a"><circle cx="220" cy="180" r="11"/><circle cx="292" cy="180" r="11"/></g><ellipse cx="256" cy="222" rx="38" ry="28" fill="#e8f6fd"/><path d="M240 210 Q256 202 272 210 Q270 224 256 226 Q242 224 240 210Z" fill="#1b2a4a"/></svg>`;
/** The bear saying something. `text` is plain text. */
const bearSays = (text, cls = "") => `<div class="says ${cls}">${BEAR}<p>${esc(text)}</p></div>`;

// ───────────────────────── voice ─────────────────────────

const VOICE = { voice: "orion", gender: "m" };
const say = (text) => speak(text, VOICE).catch((e) => console.warn("Voice:", e.message));
const autoSay = (text) => { if (S.settings().speak) say(text); };
const hearBtn = (text) => `<button type="button" class="btn small hear" data-hear="${esc(text)}" aria-label="Hear it">🔊</button>`;
const bindHear = () => on("[data-hear]", (b) => say(b.dataset.hear));

// ───────────────────────── router ─────────────────────────

const routes = [
  [/^$/, viewHome], [/^test\/(\w+)$/, viewIntro], [/^run\/(\w+)$/, viewRun],
  [/^result\/(\w+)(?:\/(\d+))?$/, viewResult], [/^me$/, viewMe], [/^settings$/, viewSettings], [/^call\/([\w-]+)$/, viewCall],
];
let screen = 0; // goes up on every screen change, so a finished wait knows it's stale
function route() {
  stop();
  stopRinging();
  const path = location.hash.replace(/^#\/?/, "");
  for (const [re, fn] of routes) {
    const m = path.match(re);
    if (!m || (m[1] && fn !== viewCall && !metaOf(m[1]))) continue;
    document.querySelectorAll("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === (path || "home")));
    fn(...m.slice(1));
    window.scrollTo(0, 0);
    return;
  }
  location.replace("#/");
}
function render(html) { screen++; app.innerHTML = html; bindHear(); }

function toast(msg, ms = 3200) {
  let t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), ms);
}

// ───────────────────────── home ─────────────────────────

const latest = (id) => S.results(id).at(-1);
/** The short name of a result: "The Campfire Type", or "Strong: Patterns". */
function resultName(id, r) {
  if (id !== "brain") { const h = headline(testById(id), r.v); return `${h.emoji} ${h.name}`; }
  const s = strengths(r.v);
  return s.even ? "🧠 Even all around" : `${AREAS[s.top[0]].emoji} Strong: ${s.top.map((a) => AREAS[a].name).join(", ")}`;
}

function viewHome() {
  const run = S.run();
  render(`
    <section class="hero">
      <img class="hero-banner" src="icons/banner.webp" alt="Another glorious day: a polar bear relaxing on top of the world" width="1200" height="675">
      <p class="eyebrow">Polar World</p>
      <h1>Who are you?</h1>
      <p class="lede">Take a short test. I’ll tell you what your answers say about you, and one thing to try.</p>
      ${Calls.config().on || Calls.support() === "none" ? "" : `<p><a class="btn small" href="#/settings">📞 Let the bear call you, 1 to 10 times a day</a></p>`}
    </section>
    ${S.storageWorks() ? "" : `<p class="note warn">⚠️ This browser isn’t saving your results (private browsing?). Use a normal window to keep them.</p>`}
    ${run ? `<p class="note resume"><b>${esc(metaOf(run.id)?.title)}</b> is half done. <a class="btn small primary" href="#/run/${run.id}">Keep going</a></p>` : ""}
    <div class="tests">
      ${ALL.map((t) => { const r = latest(t.id); return `
        <a class="test-card" href="${r ? `#/result/${t.id}` : `#/test/${t.id}`}">
          <span class="test-emoji" aria-hidden="true">${t.emoji}</span>
          <span><b class="skit-title">${esc(t.title)}</b><span class="skit-en">${esc(t.sub)}</span>
          <span class="tag">${r ? esc(resultName(t.id, r)) : countOf(t.id)}</span></span>
        </a>`; }).join("")}
    </div>
    `);
}

// ───────────────────────── before a test ─────────────────────────

function viewIntro(id) {
  const t = metaOf(id), text = t.intro;
  render(`
    <section class="intro">
      <a class="back" href="#/">← Tests</a>
      <h1>${t.emoji} ${esc(t.title)}</h1>
      ${bearSays(text)}
      <p class="how">${id === "brain"
        ? "This is for finding your strong spots. It isn’t an IQ test: a real IQ score needs a trained person and a much longer test."
        : "There are no right answers. Go with your first feeling, and answer how you are, not how you’d like to be."}</p>
      <label class="toggle"><input type="checkbox" id="read" ${S.settings().speak ? "checked" : ""}> 🔊 Read it to me</label>
      <p class="muted small">${countOf(id)}. ${id === "brain" ? "Your score stays" : "Your answers stay"} on this phone.</p>
      <button type="button" class="btn primary big" id="start">Start</button>
    </section>`);
  $("#read").addEventListener("change", (e) => S.setSetting("speak", e.target.checked));
  on("#start", () => {
    S.setRun({ id, answers: [], ...(id === "brain" ? { seed: crypto.getRandomValues(new Uint32Array(1))[0] } : {}) });
    location.hash = `#/run/${id}`;
  });
  autoSay(text);
}

// ───────────────────────── taking a test ─────────────────────────

function viewRun(id) {
  if (S.run()?.id !== id) return location.replace(`#/test/${id}`);
  id === "brain" ? puzzleStep(buildPuzzles(S.run().seed)) : questionStep(testById(id));
}

const head = (i, n, back) => `
  <div class="run-head">
    <a class="back" href="#/" aria-label="Stop for now">✕</a>
    <div class="bar" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${i}"><i style="width:${(i / n) * 100}%"></i></div>
    <span class="muted small">${i + 1}/${n}</span>
  </div>
  ${back ? `<button type="button" class="btn small" id="prev">← Go back one</button>` : ""}`;
const focusQ = () => { $(".q")?.focus({ preventScroll: true }); window.scrollTo(0, 0); };
const answer = (v) => S.setRun({ ...S.run(), answers: [...S.run().answers, v] });

function questionStep(test) {
  const { answers } = S.run(), i = answers.length, n = test.items.length;
  if (i >= n) return finish(test.id, { v: scoreTest(test, answers), m: moments(test, answers) });
  const it = test.items[i];
  const lines = it.moment ? [it.text, ...it.options.map((o) => o.say)] : [it.text];
  const next = test.items[i + 1];
  if (S.settings().speak) prefetch([...lines, ...(next ? [next.text] : [])].map((t) => [t, VOICE.voice]));
  render(`<section class="run">${head(i, n, i > 0)}
    <p class="eyebrow">${it.moment ? "Picture this" : "How much is this you?"}</p>
    <h1 class="q" tabindex="-1">${esc(it.text)} ${hearBtn(it.text)}</h1>
    <div class="choices ${it.moment ? "" : "scale"}">${(it.moment ? it.options.map((o) => o.t) : ANSWERS).map((t, k) => `<button type="button" class="choice" data-k="${k}">${esc(t)}</button>`).join("")}</div>
    <div id="after" aria-live="polite"></div></section>`);
  on("#prev", () => { S.setRun({ ...S.run(), answers: answers.slice(0, -1) }); stop(); questionStep(test); });
  on(".choice", async (b) => {
    const k = +b.dataset.k, me = screen;
    sfx.select();
    stop();
    app.querySelectorAll(".choice, #prev").forEach((x) => { x.disabled = true; });
    b.classList.add("picked");
    answer(it.moment ? k : k + 1);
    if (!it.moment) { await sleep(220); if (me === screen) questionStep(test); return; }
    $("#after").innerHTML = `${bearSays(it.options[k].say)}<button type="button" class="btn primary big" id="next">Next</button>`;
    on("#next", () => { stop(); questionStep(test); });
    $("#next").scrollIntoView({ block: "nearest" });
    autoSay(it.options[k].say);
  });
  focusQ();
  autoSay(it.text);
}

// ── puzzles ──

const INK = ["#7b2cbf", "#ffb703", "#00a6a6"], INKS = ["purple", "gold", "teal outline"];
const star = Array.from({ length: 10 }, (_, k) => { const a = (k * Math.PI) / 5 - Math.PI / 2, r = k % 2 ? 4.4 : 10; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(" ");
const SHAPE = {
  circle: `<circle r="9"/>`, square: `<rect x="-8.5" y="-8.5" width="17" height="17" rx="2"/>`, triangle: `<path d="M0-9.5 10 8H-10Z"/>`, star: `<polygon points="${star}"/>`,
  heart: `<path d="M0 9C-14-1-9-10-4-9-1.500-8.500 0-5 0-5S1.500-8.500 4-9C9-10 14-1 0 9Z"/>`, arrow: `<path d="M0-20 13-3H5V19H-5V-3H-13Z"/>`,
};
function cellSvg(c) {
  const cols = c.n <= 1 ? 1 : c.n <= 4 ? 2 : 3, rows = Math.ceil(c.n / cols), gap = cols === 3 ? 19 : 25, k = c.n === 1 ? (c.s === "arrow" ? 1.2 : 2.2) : cols === 3 ? 0.8 : 1.05;
  const marks = Array.from({ length: c.n }, (_, i) => {
    const y = Math.floor(i / cols), inRow = y === rows - 1 ? c.n - cols * y : cols;
    return `<g transform="translate(${(i % cols - (inRow - 1) / 2) * gap} ${(y - (rows - 1) / 2) * gap}) rotate(${c.d}) scale(${k})">${SHAPE[c.s]}</g>`;
  }).join("");
  const paint = c.f === 2 ? `fill="none" stroke="${INK[2]}" stroke-width="3"` : `fill="${INK[c.f]}"`;
  const label = c.s === "arrow" ? `arrow pointing ${["up", "up right", "right", "down right", "down", "down left", "left", "up left"][c.d / 45]}` : `${c.n} ${INKS[c.f]} ${c.s}${c.n > 1 ? "s" : ""}`;
  return `<svg viewBox="-32 -32 64 64" role="img" aria-label="${label}" ${paint}>${marks}</svg>`;
}

function puzzleStep(puzzles) {
  const { answers } = S.run(), i = answers.length, n = puzzles.length;
  if (i >= n) return finish("brain", { v: scorePuzzles(puzzles, puzzles.map((p, k) => same(p.answer, answers[k]))) });
  const p = puzzles[i], area = AREAS[p.area];
  render(`<section class="run">${head(i, n, false)}
    <p class="eyebrow">${area.emoji} ${area.name}</p>
    <h1 class="q" tabindex="-1">${esc(p.q)} ${hearBtn(p.q)}</h1>
    ${p.grid ? `<div class="matrix">${p.grid.map((c) => `<div>${cellSvg(c)}</div>`).join("")}<div class="hole" role="img" aria-label="empty box">?</div></div>` : ""}
    ${p.kind === "tap"
      ? `<div class="tiles">${TILES.map((t, k) => `<button type="button" class="memo" data-k="${k}" data-own-sound disabled><span>${t}</span><i></i></button>`).join("")}</div>
         <div class="row center"><button type="button" class="btn primary big" id="watch">▶ Show me</button><button type="button" class="btn" id="clear" hidden>Clear</button><button type="button" class="btn primary" id="done" hidden disabled>Done</button></div>`
      : `<div class="choices ${p.grid ? "pics" : ""}">${p.options.map((o, k) => `<button type="button" class="choice" data-k="${k}">${p.grid ? cellSvg(o) : esc(o)}</button>`).join("")}</div>`}
    <div id="after" aria-live="polite"></div></section>`);

  const settle = (given) => {
    const right = same(p.answer, given);
    stop();
    answer(given);
    sfx[right ? "right" : "oops"]();
    $("#after").innerHTML = `${bearSays(`${right ? "Yes!" : "Not this time."} ${p.why}`, right ? "good" : "")}<button type="button" class="btn primary big" id="next">${i + 1 === n ? "See my strengths" : "Next"}</button>`;
    on("#next", () => { stop(); puzzleStep(puzzles); });
    $("#next").scrollIntoView({ block: "nearest" });
  };
  if (p.kind === "tap") tapPuzzle(p, settle);
  else on(".choice", (b) => {
    const k = +b.dataset.k;
    app.querySelectorAll(".choice").forEach((x, j) => { x.disabled = true; if (j === p.answer) x.classList.add("right"); });
    if (k !== p.answer) b.classList.add("wrong");
    settle(k);
  });
  focusQ();
  autoSay(p.q);
}

function tapPuzzle(p, settle) {
  const tiles = [...app.querySelectorAll(".memo")], me = screen;
  let given = [];
  const show = () => {
    tiles.forEach((t, k) => { const at = given.indexOf(k); t.classList.toggle("on", at >= 0); t.querySelector("i").textContent = at >= 0 ? at + 1 : ""; });
    $("#done").disabled = given.length !== p.seq.length;
  };
  on("#watch", async (b) => {
    b.hidden = true;
    stop();
    await sleep(500);
    for (const k of p.seq) {
      if (me !== screen) return;
      tiles[k].classList.add("lit");
      sfx.select();
      await sleep(750);
      tiles[k].classList.remove("lit");
      await sleep(250);
    }
    if (me !== screen) return;
    tiles.forEach((t) => { t.disabled = false; });
    $("#clear").hidden = $("#done").hidden = false;
  });
  on(".memo", (t) => {
    const k = +t.dataset.k;
    if (given.includes(k)) given = given.filter((x) => x !== k);
    else if (given.length < p.seq.length) given.push(k);
    sfx.click();
    show();
  });
  on("#clear", () => { given = []; show(); });
  on("#done", () => {
    tiles.forEach((t) => { t.disabled = true; });
    $("#clear").hidden = $("#done").hidden = true;
    settle(given);
  });
}

function finish(id, r) {
  S.addResult(id, r);
  sfx.win();
  location.replace(`#/result/${id}`);
}

// ───────────────────────── results ─────────────────────────

const dateOf = (at) => new Date(at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
const WHERE = { low: (s) => `Leans “${s.low.toLowerCase()}”`, mid: () => "In the middle", high: (s) => `Leans “${s.high.toLowerCase()}”` };
const meter = (s, v) => `
  <div class="meter"><p><b>${esc(s.name)}</b> <span class="muted">${esc(WHERE[band(v)](s))}</span></p>
    <div class="track" role="img" aria-label="${esc(s.name)}: ${v} out of 100, from ${esc(s.low)} to ${esc(s.high)}"><i style="left:${v}%"></i></div>
    <p class="ends small muted"><span>${esc(s.low)}</span><span>${esc(s.high)}</span></p></div>`;
const facts = (rows) => `<dl class="facts">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>`;

function viewResult(id, at) {
  const all = S.results(id), k = at ? all.findIndex((r) => r.at === +at) : all.length - 1;
  if (k < 0) return location.replace(`#/test/${id}`);
  const body = id === "brain" ? brainResult(all[k], all[k - 1]) : testResult(testById(id), all[k], all[k - 1], k);
  const todo = ALL.find((t) => !S.results(t.id).length);
  render(`
    <a class="back" href="#/">← Tests</a>
    ${body.html}
    ${S.cloud().code ? "" : `<div class="note keep">📱 <b>This result is only on this phone.</b> If the phone clears its data, it’s gone. <a href="#/me">Keep it with a save code</a></div>`}
    <div class="row center">
      ${todo ? `<a class="btn primary" href="#/test/${todo.id}">Next: ${esc(todo.title)}</a>` : `<a class="btn primary" href="#/me">See all about me</a>`}
      <a class="btn" href="#/test/${id}">↻ Take it again</a>
    </div>
    ${all.length > 1 ? `<h2>Your results over time</h2><ul class="history">${all.map((r, j) => `<li><a href="#/result/${id}/${r.at}" ${j === k ? 'aria-current="true"' : ""}>${dateOf(r.at)}</a> ${esc(resultName(id, r))}</li>`).reverse().join("")}</ul>` : ""}`);
  on("#aloud", () => say(body.aloud));
}

const ALOUD = `<button type="button" class="btn small" id="aloud">🔊 Read it to me</button>`;

function testResult(t, r, before, k) {
  const h = headline(t, r.v), keys = Object.keys(t.scales);
  const tries = keys.map((s) => { const a = t.advice[s][band(r.v[s])]; return a.tries[k % a.tries.length]; });
  return {
    aloud: `You’re ${h.name}. ${h.line} ${keys.map((s) => t.advice[s][band(r.v[s])].means).join(" ")} Here’s one thing to try: ${tries[0]}`,
    html: `
      <section class="finish solo"><p class="muted small">Right now, you look like</p><p class="big-emoji" aria-hidden="true">${h.emoji}</p><h1 class="type">${esc(h.name)}</h1><p class="lede">${esc(h.line)}</p>${ALOUD}</section>
      ${keys.map((s) => { const a = t.advice[s][band(r.v[s])]; return `<section class="panel">${meter(t.scales[s], r.v[s])}<p>${esc(a.means)}</p>${facts([["💪 Good for", a.good], ["👀 Watch for", a.watch]])}</section>`; }).join("")}
      <section class="panel try"><h2>Try this week</h2><ul>${tries.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>
      ${needsCare(t, r.v) ? `<p class="note care">💙 Your answers sound heavy. If stress, worry or low days keep getting in the way of your life, talking to a doctor, a counselor or someone you trust really helps. If you ever feel like you can’t go on, call or text <a href="tel:988">988</a> in the US, any time. Somewhere else, call your local emergency number.</p>` : ""}
      ${bearSays([r.m && momentLine(t, r.v, r.m), before && keys.map((s) => change(t.scales[s], before.v[s], r.v[s])).join(" "), "This is how you answered today. It’s a hint about you, and people do change."].filter(Boolean).join(" "))}
      <details class="small muted about"><summary>How does this work?</summary><p>The “how much is this you?” questions come from the International Personality Item Pool, a free set used in psychology research. This is a short version, so it shows which way you lean. It doesn’t compare you with other people or diagnose anything. The “picture this” questions are ours. They’re there to get you thinking and aren’t part of your score.</p></details>`,
  };
}

function brainResult(r, before) {
  const s = strengths(r.v), names = (l) => list(l.map((a) => AREAS[a].name.toLowerCase()));
  const total = (x) => Object.values(x.v).reduce((a, b) => a + b, 0);
  const title = s.even ? "Even all around" : `Your strong spot${s.top.length > 1 ? "s" : ""}: ${list(s.top.map((a) => AREAS[a].name.toLowerCase()))}`;
  const line = s.even ? "You did about the same in all four areas." : s.top.map((a) => AREAS[a].good).join(" ");
  return {
    aloud: `${title}. ${line} ${s.grow.length ? `To grow ${names(s.grow)}, try this: ${AREAS[s.grow[0]].tip}` : ""}`,
    html: `
      <section class="finish solo"><p class="big-emoji" aria-hidden="true">${s.even ? "🧠" : AREAS[s.top[0]].emoji}</p><h1 class="type">${esc(title)}</h1><p class="lede">${esc(line)}</p>${ALOUD}</section>
      <section class="panel"><h2>Your four areas</h2>${Object.entries(AREAS).map(([a, x]) => `<div class="area"><span>${x.emoji} ${x.name}</span><span class="pips" role="img" aria-label="${r.v[a]} of 4">${[1, 2, 3, 4].map((k) => `<i class="${k <= r.v[a] ? "on" : ""}"></i>`).join("")}</span><b>${r.v[a]}/4</b></div>`).join("")}</section>
      <section class="panel try"><h2>${s.grow.length ? "Tricks to grow" : "Tricks to go further"}</h2><ul>${(s.grow.length ? s.grow : Object.keys(AREAS)).map((a) => `<li><b>${AREAS[a].name}:</b> ${esc(AREAS[a].tip)}</li>`).join("")}</ul></section>
      ${bearSays(`${before ? `You got ${total(r)} of 16. Last time it was ${total(before)}. ` : ""}Four puzzles per area is only a taste, and sleep, stress or a noisy room can change it. This isn’t an IQ score, and it can’t tell you how smart you are.`)}`,
  };
}

// ───────────────────────── about me ─────────────────────────

function viewMe() {
  const done = ALL.filter((t) => latest(t.id)), code = S.cloud().code;
  render(`
    <h1>About me</h1>
    ${done.length ? `<div class="tests">${done.map((t) => { const r = latest(t.id); return `
      <section class="panel"><p class="muted small">${esc(t.title)} · ${dateOf(r.at)}</p><h2 class="mine">${esc(resultName(t.id, r))}</h2>
        ${t.id === "brain" ? "" : `<p>${esc(headline(t, r.v).line)}</p>${Object.entries(t.scales).map(([s, x]) => meter(x, r.v[s])).join("")}`}
        <a href="#/result/${t.id}">Read more</a></section>`; }).join("")}</div>
      ${done.length < ALL.length ? `<p class="muted">${ALL.length - done.length} more to fill in the picture. <a href="#/">See the tests</a></p>` : ""}`
    : `${bearSays("Nothing here yet. Take your first test and I’ll start your page.")}<a class="btn primary" href="#/">See the tests</a>`}
    <section class="panel"><h2>Keep my results</h2>
      ${code ? `<p>Your save code. Screenshot it or write it down:</p><p class="code-row"><b class="code big">${esc(code)}</b> <button type="button" class="btn small" id="copy">📋 Copy</button></p><p class="small muted">New results are saved to it on their own. Anyone with this code can see your results, so keep it to yourself.</p>`
        : S.hasProgress() ? `<p>Your results are only on this phone. A save code keeps a copy online, so you can get them back if the phone clears its data or you get a new one. Only the results are saved, not each answer.</p><button type="button" class="btn primary" id="make">Get a save code</button>` : ""}
      <form class="restore-row"><label class="small" for="code"><b>Have a save code?</b></label><input id="code" placeholder="OSO-XXXXX-XXXXX" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn small">Bring back my results</button></form>
    </section>
    ${S.hasProgress() || code ? `<section class="panel"><h2>Delete my results</h2><p class="small">Erases everything on this phone${code ? " and the online copy" : ""}. This can’t be undone.</p><button type="button" class="btn danger" id="wipe">Delete my results</button></section>` : ""}`);
  on("#make", async (b) => { b.disabled = true; try { await createCode(); viewMe(); toast("Saved ✓ Write your code down"); } catch (e) { b.disabled = false; toast(e.message, 5000); } });
  on("#copy", async () => { try { await navigator.clipboard.writeText(code); toast("Copied ✓"); } catch { toast(code, 6000); } });
  on("#wipe", async (b) => {
    if (!confirm("Delete all your results? This can’t be undone.")) return;
    b.disabled = true;
    try { await forget(); viewMe(); toast("Deleted ✓"); } catch (e) { b.disabled = false; toast(e.message, 6000); }
  });
  $(".restore-row").addEventListener("submit", async (e) => {
    e.preventDefault();
    const b = e.target.querySelector("button");
    b.disabled = true;
    try { const n = await restore($("#code").value); viewMe(); toast(n ? `Welcome back! ${n} result${n === 1 ? "" : "s"} restored ✓` : "Code linked ✓"); } catch (err) { b.disabled = false; toast(err.message, 5000); }
  });
}

// ───────────────────────── settings ─────────────────────────

function viewSettings() {
  const s = S.settings(), voices = browserVoices();
  render(`
    <h1>Settings</h1>
    <section class="panel toggles"><h2>Sound</h2>
      <label><input type="checkbox" data-set="speak" ${s.speak ? "checked" : ""}> 🔊 Read questions out loud</label>
      <label><input type="checkbox" data-set="sounds" ${s.sounds ? "checked" : ""}> 🔔 Sound effects</label>
      <label><input type="checkbox" id="device" ${s.ttsSource === "browser" ? "checked" : ""}> 📱 Use this device’s voice</label>
      ${voices.length ? `<label>Device voice <select id="voice"><option value="">Automatic</option>${voices.map((v) => `<option ${v.name === s.browserVoice ? "selected" : ""}>${esc(v.name)}</option>`).join("")}</select></label>` : ""}
      <button type="button" class="btn small" data-hear="Hi! I’m your teacher. Let’s find out who you are.">▶ Try the voice</button>
    </section>
    <section class="panel" id="calls"></section>
    <section class="panel"><h2>Your privacy</h2><p>No account, no ads, no tracking. Your results stay on this phone unless you ask for a save code on the <a href="#/me">About me</a> page. What you tell the bear on a call isn’t saved anywhere. You can delete everything there too.</p></section>`);
  panel($("#calls"), { app: "Know You", caller: "The bear", code: S.cloud().code, queue: callQueue, toast,
    blurb: "Your polar bear calls during the day for a two-minute check-in: how you’re doing, and one small thing to think about." });
  app.querySelectorAll("[data-set]").forEach((el) => el.addEventListener("change", () => S.setSetting(el.dataset.set, el.checked)));
  $("#device").addEventListener("change", (e) => S.setSetting("ttsSource", e.target.checked ? "browser" : "auto"));
  $("#voice")?.addEventListener("change", (e) => S.setSetting("browserVoice", e.target.value));
}

// ───────────────────────── calls ─────────────────────────
// The bear calls: a notification (sw.js), the ringing screen (callui.js), then a short check-in out loud.
// The bear talks and you tap. Answers aren't saved; we only remember which check-ins you've had.

const CALLER = "Your polar bear";

/** Check-ins you haven't had yet first (in random order), then the ones from longest ago. */
function callQueue(n = 12) {
  const had = S.settings().heard ?? [];
  const fresh = CHECKINS.filter((x) => !had.includes(x.id)).map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);
  return [...fresh, ...had.map(checkinById).filter(Boolean)].slice(0, n).map((x) => ({ skit: x.id, name: CALLER, title: x.title, flag: x.emoji }));
}

/** The tip from your latest test, if it's had a day to sink in and we haven't asked today. */
function followUp() {
  const t = TESTS.filter((x) => latest(x.id)).sort((a, b) => latest(b.id).at - latest(a.id).at)[0];
  const today = new Date().toDateString();
  if (!t || Date.now() - latest(t.id).at < 20 * 3600e3 || S.settings().asked === today) return null;
  const { tries } = t.advice[t.main][band(latest(t.id).v[t.main])];
  return { text: `Last time I gave you something to try: ${tries[(S.results(t.id).length - 1) % tries.length]} How did it go?`, options: FOLLOW_UP, asked: today };
}

function viewCall(id) {
  const c = checkinById(id) ?? checkinById(callQueue(1)[0].skit);
  render("");
  ring(app, { kind: "Know You", face: BEAR, badge: c.emoji, name: CALLER, about: c.title, tip: "A two-minute check-in. The bear talks, you tap your answer." }, {
    onYes: () => checkin(c), onEnd: () => { location.hash = "#/"; }, toast,
  });
  prefetch([[HELLO, VOICE.voice], [c.q, VOICE.voice]]);
}

const HELLO = "Hi, it’s your bear! Got two minutes? First things first: how are you right now?";

async function checkin(c) {
  const more = followUp();
  const steps = [{ text: HELLO, options: FEELINGS, feeling: true }, ...(more ? [more] : []), { text: c.q, options: c.options }];
  prefetch(steps.flatMap((s) => s.options.map((o) => [o[1], VOICE.voice])).concat([[c.bye, VOICE.voice]]));
  for (const [i, s] of steps.entries()) if (!(await callStep(c, s, i, steps.length))) return; // left the screen
  if (more) S.setSetting("asked", more.asked);
  S.setSetting("heard", [...(S.settings().heard ?? []).filter((x) => x !== c.id), c.id]);
  const t = c.test && !latest(c.test) ? testById(c.test) : null;
  render(`<section class="run on-call"><p class="eyebrow">📞 ${esc(c.title)}</p>${bearSays(c.bye)}
    <div class="row center"><button type="button" class="btn primary big" id="bye">👋 Bye!</button></div>
    ${t ? `<p class="note">Want to know more? Try <a href="#/test/${t.id}"><b>${esc(t.title)}</b></a></p>` : ""}</section>`);
  on("#bye", () => { stop(); sfx.hangup(); location.hash = "#/"; });
  say(c.bye);
}

/** One question on the call. Resolves true when it's time for the next one. */
function callStep(c, s, i, n) {
  return new Promise((done) => {
    render(`<section class="run on-call">
      <div class="run-head"><a class="back" href="#/" aria-label="Hang up">📵</a><div class="bar" aria-hidden="true"><i style="width:${(i / n) * 100}%"></i></div></div>
      <p class="eyebrow">📞 ${esc(c.title)}</p>
      ${bearSays(s.text)}
      <div class="choices">${s.options.map((o, k) => `<button type="button" class="choice" data-k="${k}">${esc(o[0])}</button>`).join("")}</div>
      <div id="after" aria-live="polite"></div></section>`);
    window.scrollTo(0, 0);
    const me = screen;
    say(s.text);
    on(".choice", async (b) => {
      const k = +b.dataset.k, reply = s.options[k][1], low = s.feeling && k === s.options.length - 1;
      sfx.select();
      app.querySelectorAll(".choice").forEach((x) => { x.disabled = true; });
      b.classList.add("picked");
      $("#after").innerHTML = `${bearSays(reply)}${low ? `<p class="note care">💙 If you ever feel like you can’t go on, call or text <a href="tel:988">988</a> in the US, any time. Somewhere else, call your local emergency number.</p>` : ""}<button type="button" class="btn primary big" id="next">Next</button>`;
      let gone = false;
      const next = () => { if (gone || me !== screen) return; gone = true; stop(); done(true); };
      on("#next", next);
      $("#next").scrollIntoView({ block: "nearest" });
      // Like a real call, it moves on by itself after the bear has spoken, except when someone's low.
      const spoke = await speak(reply, VOICE).then(() => true, () => false);
      if (spoke && !low) { await sleep(900); next(); }
    });
  });
}

// ───────────────────────── start ─────────────────────────

installClickSounds("[data-own-sound], .choice");
window.addEventListener("hashchange", route);
route();
startSync();
listen(() => /^#\/run\//.test(location.hash) || !!$(".on-call"), (id) => { const to = `#/call/${id}`; if (location.hash === to) { if (!$(".call, .on-call")) route(); } else location.hash = to; });
Calls.refresh(callQueue());
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
