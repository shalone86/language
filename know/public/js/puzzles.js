// Brain puzzles: 16 per run (4 each of patterns, words, memory, numbers), easy to hard. Patterns,
// memory and numbers are generated from a seed, so a retake is fresh and a reload brings back the same run.
// This shows strengths and teaches tricks. It is NOT an IQ test and never gives an IQ number.

export const AREAS = {
  patterns: { emoji: "🧩", name: "Patterns", good: "You spot the rule behind what you see. That helps with fixing things, design, charts and learning by watching.", tip: "Look across one row and ask what changes: the shape, the number or the color? Then check the next row. One rule at a time." },
  words: { emoji: "💬", name: "Words & logic", good: "You see how ideas connect. That helps with explaining, writing, and catching a bad argument.", tip: "Turn the pair into a sentence: “A glove goes on a hand.” Then use the same sentence for the other pair." },
  memory: { emoji: "🧠", name: "Memory", good: "You hold things in your mind while you use them. That helps with directions, names and juggling tasks.", tip: "Group things in twos or threes, or make a tiny story: the dog chased the fox into the moon." },
  numbers: { emoji: "🔢", name: "Numbers", good: "You’re comfortable with amounts. That helps with money, cooking, building and seeing through a “deal”.", tip: "Round first to get close, then fix it. For 20% off, take 10% and double it." },
};

export function rng(seed) { // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const mix = (r, list) => { const b = [...list]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const take = (r, list, n) => mix(r, list).slice(0, n);

/** Shuffle the answer in with three different wrong ones. */
function choice(r, area, q, right, wrong, why, extra = {}) {
  const key = (x) => JSON.stringify(x), seen = new Set([key(right)]), bad = [];
  for (const w of wrong) if (!seen.has(key(w)) && bad.length < 3) { seen.add(key(w)); bad.push(w); }
  const options = mix(r, [right, ...bad]);
  return { area, kind: "choice", q, options, answer: options.findIndex((o) => key(o) === key(right)), why, ...extra };
}

// ── patterns: 3×3 grids with the last cell missing. A cell is { s: shape, n: how many, f: color, d: turn } ──
const SHAPES = ["circle", "square", "triangle", "star", "heart"];
const cell = (s, n = 1, f = 0, d = 0) => ({ s, n, f, d });
const Q = "Which one goes in the empty box?";
const gridOf = (fn) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => fn(r, c)));

function patterns(r) {
  const S = take(r, SHAPES, 3), f0 = int(r, 0, 2), out = [];
  let g = gridOf((y, x) => cell(S[y], x + 1, f0));
  out.push([g, [cell(S[2], 2, f0), cell(S[1], 3, f0), cell(S[0], 3, f0)], "Each row keeps its shape, and each column adds one more."]);
  const start = int(r, 0, 7) * 45, step = r() < 0.5 ? 45 : -45, turn = (k) => (((start + step * k) % 360) + 360) % 360;
  g = gridOf((y, x) => cell("arrow", 1, f0, turn(y * 3 + x)));
  out.push([g, [turn(7), turn(9), turn(12), turn(10)].map((d) => cell("arrow", 1, f0, d)), `The arrow turns a little ${step > 0 ? "clockwise" : "counterclockwise"} each time, reading left to right.`]);
  const rows = take(r, [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 2], [2, 3], [3, 2], [1, 4]], 3);
  const s = S[0], sum = rows[2][0] + rows[2][1];
  g = gridOf((y, x) => cell(s, x === 2 ? rows[y][0] + rows[y][1] : rows[y][x], f0));
  out.push([g, [sum + 1, sum - 1, sum + 2, sum - 2].filter((n) => n > 0).map((n) => cell(s, n, f0)), "In each row, the first box plus the second box makes the third."]);
  g = gridOf((y, x) => cell(S[(y + x) % 3], 1, (y + 2 * x) % 3));
  const a = g[8], o = [1, 2].map((k) => S[(S.indexOf(a.s) + k) % 3]);
  out.push([g, [cell(a.s, 1, (a.f + 1) % 3), cell(o[0], 1, a.f), cell(o[1], 1, (a.f + 2) % 3)], "Every row and column has each shape once and each color once."]);
  return out.map(([grid, wrong, why]) => choice(r, "patterns", Q, grid[8], wrong, why, { grid: grid.slice(0, 8) }));
}

// ── words & logic ──
const PAIRS = [
  ["Glove is to hand as sock is to…", "foot", ["shoe", "leg", "wool"], "A glove goes on a hand. A sock goes on a foot."],
  ["Bird is to nest as bee is to…", "hive", ["honey", "flower", "sting"], "A bird lives in a nest. A bee lives in a hive."],
  ["Hot is to cold as early is to…", "late", ["morning", "clock", "soon"], "They’re opposites."],
  ["Chef is to kitchen as pilot is to…", "cockpit", ["airport", "ticket", "sky map"], "It’s where each one works. The pilot works in the cockpit."],
  ["Page is to book as brick is to…", "wall", ["clay", "hammer", "red"], "Many pages make a book. Many bricks make a wall."],
  ["Thermometer is to temperature as scale is to…", "weight", ["kitchen", "number", "fish"], "Each tool measures something."],
  ["Seed is to tree as egg is to…", "chicken", ["nest", "breakfast", "shell"], "One grows into the other."],
  ["Drop is to ocean as grain is to…", "beach", ["bread", "farmer", "wind"], "A tiny piece of something huge: a grain of sand and a beach."],
  ["Brake is to stop as key is to…", "start", ["metal", "pocket", "driver"], "It’s what each one does in a car."],
  ["Whisper is to shout as jog is to…", "sprint", ["walk", "shoes", "sweat"], "The second is a much stronger version of the first."],
];
const ODD = [
  [["apple", "banana", "carrot", "grape"], 2, "A carrot is a vegetable. The rest are fruits."],
  [["violin", "guitar", "harp", "drum"], 3, "A drum has no strings."],
  [["shark", "dolphin", "salmon", "tuna"], 1, "A dolphin is a mammal. The rest are fish."],
  [["Mars", "Venus", "Moon", "Jupiter"], 2, "The Moon isn’t a planet."],
  [["happy", "glad", "cheerful", "tired"], 3, "The others all mean happy."],
  [["inch", "pound", "mile", "foot"], 1, "A pound measures weight. The rest measure length."],
  [["whisper", "yell", "stare", "mumble"], 2, "You stare with your eyes. The rest use your voice."],
  [["penguin", "eagle", "robin", "crow"], 0, "A penguin can’t fly."],
];
const LOGIC = [
  ["All of Rosa’s dogs are brown. Biscuit is Rosa’s dog. What must be true?", "Biscuit is brown", ["All brown dogs are Rosa’s", "Biscuit is small", "Rosa has one dog"], "Biscuit is one of Rosa’s dogs, so Biscuit is brown. The rest might be true, but we can’t know."],
  ["Dee is taller than Mo. Mo is taller than Sam. Who is shortest?", "Sam", ["Mo", "Dee", "Can’t tell"], "Dee, then Mo, then Sam."],
  ["If it rains, the game is off. The game is on. What must be true?", "It isn’t raining", ["It’s sunny", "It rained yesterday", "The game is almost over"], "Rain would have stopped the game, so it can’t be raining. It could still be cloudy."],
  ["Some nurses are runners. All runners own sneakers. What must be true?", "Some nurses own sneakers", ["All nurses own sneakers", "All runners are nurses", "Only runners own sneakers"], "The nurses who run own sneakers. We don’t know about the others."],
  ["Ana parked left of Ben. Cal parked right of Ben. Who’s in the middle?", "Ben", ["Ana", "Cal", "Can’t tell"], "Left to right: Ana, Ben, Cal."],
  ["The store closes at 9 every day except Sunday. It’s 9:30 and the store is open. What must be true?", "It’s Sunday", ["It’s Saturday", "It closes at 10", "It’s a holiday sale"], "On every other day it would be closed by now."],
];
function words(r) {
  const [p1, p2] = take(r, PAIRS, 2), [odd] = take(r, ODD, 1), [l] = take(r, LOGIC, 1);
  const say = ([q, a, w, why]) => choice(r, "words", q, a, w, why);
  return [say(p1), choice(r, "words", "Which one doesn’t belong?", odd[0][odd[1]], odd[0].filter((_, i) => i !== odd[1]), odd[2]), say(p2), say(l)];
}

// ── memory: pictures light up one at a time, then you tap them back ──
export const TILES = ["🐶", "🌙", "🍎", "🚗", "🦊", "⭐", "🎈", "🐟", "🌵"];
function memory(r) {
  return [[3, false], [5, false], [4, true], [6, false]].map(([n, back]) => {
    const seq = take(r, TILES.map((_, i) => i), n);
    return { area: "memory", kind: "tap", q: back ? "Watch, then tap them in backward order: last one first." : "Watch, then tap them in the same order.", seq, back, answer: back ? [...seq].reverse() : seq, why: `It was ${(back ? [...seq].reverse() : seq).map((i) => TILES[i]).join(" ")}` };
  });
}

// ── numbers ──
function numbers(r) {
  const out = [], n$ = (x) => `$${x}`;
  const price = int(r, 3, 6), many = int(r, 2, 3), change = 20 - price * many;
  out.push(choice(r, "numbers", `Tacos are $${price} each. You buy ${many} and pay with a $20 bill. How much change do you get?`, n$(change), [change + 1, change - 1, 20 - price, change + 2].map(n$), `${many} × $${price} is $${price * many}, and $20 − $${price * many} is $${change}.`));
  const a = int(r, 2, 5), k = int(r, 3, 6), seq = [0, 1, 2, 3, 4].map((i) => a + k * i + (i * (i - 1)) / 2);
  const gaps = seq.slice(1).map((v, i) => v - seq[i]);
  out.push(choice(r, "numbers", `What comes next? ${seq.slice(0, 4).join(", ")}, …`, seq[4], [seq[4] - 1, seq[4] + 1, seq[4] + 2], `The jump grows by one each time: +${gaps.join(", +")}.`));
  const was = int(r, 3, 9) * 20, off = [10, 20, 25, 30][int(r, 0, 3)], now = was - (was * off) / 100;
  out.push(choice(r, "numbers", `A $${was} jacket is ${off}% off. What do you pay?`, n$(now), [was - off, now + 5, now - 5, now + 10].filter((x) => x > 0 && x !== now).map(n$), `${off}% of $${was} is $${was - now}, and $${was} − $${was - now} is $${now}.`));
  const t = int(r, 2, 4), w = int(r, 2, 3), m = int(r, 2, 4);
  out.push(choice(r, "numbers", `${w} painters need ${t * m} hours to paint a house. How long would ${w * m} painters need, working at the same speed?`, `${t} hours`, [`${t * m * m} hours`, `${t * m} hours`, `${t + 1} hours`, `${t * m + 2} hours`], `${m} times as many painters, so it takes ${t * m} ÷ ${m} = ${t} hours.`));
  return out;
}

export function buildPuzzles(seed) {
  const r = rng(seed);
  return [...patterns(r), ...words(r), ...memory(r), ...numbers(r)];
}

/** right: array of booleans, one per puzzle → { patterns: 0–4, … } */
export function scorePuzzles(puzzles, right) {
  const out = Object.fromEntries(Object.keys(AREAS).map((a) => [a, 0]));
  puzzles.forEach((p, i) => { if (right[i]) out[p.area]++; });
  return out;
}

export function strengths(v) {
  const top = Math.max(...Object.values(v)), low = Math.min(...Object.values(v));
  const at = (n) => Object.keys(AREAS).filter((a) => v[a] === n);
  return { even: top === low, top: at(top), grow: top === low ? [] : at(low) };
}
