# 🪞 Know You by Polar World

Short, friendly tests that teach people about themselves. A polar bear is the teacher: it asks, explains what the answers mean, and gives one thing to try.

- **🏕️ Loner or people person?** 12 scored questions + 3 everyday situations. Measures wanting company and feeling at ease with people *separately*, so "likes being alone" isn't confused with "shy".
- **🌤️ Optimist or worrier?** 14 scored questions + 4 everyday situations. Hope and worry measured separately (you can have both).
- **🧠 What is my brain good at?** 16 puzzles: patterns, words & logic, memory, numbers. New puzzles each time for everything but words, which are drawn from a pool. Shows strong spots and teaches the trick behind each puzzle. **Not an IQ test, and never gives an IQ number.**
- Each personality test has 9 possible results, each with what it means, what it's good for, what to watch for, and something to try this week. Retakes show what changed.
- High worry or very low hope adds a gentle note about getting support.

**Where the questions come from:** scored questions are word-for-word items from the [International Personality Item Pool](https://ipip.ori.org) (public domain, free for any use): Gregariousness, Friendliness, Anxiety (shortened) and Hope/Optimism. The everyday situations and all the advice were written for this app. They aren't scored.

**Privacy:** results stay on the phone. An online copy exists only if the person taps "Get a save code", and it holds results, not single answers. "Delete my results" also deletes the online copy.

## Deploy

```bash
npm run deploy:know          # from the repo root → https://know.shalonely.com
```

Uses Workers AI (the bear's voice) and a KV namespace for save codes.

| Path | What |
|---|---|
| `public/js/data/tests.js` | The personality questions, results and advice |
| `public/js/puzzles.js` | The puzzle makers, areas and tips |
| `public/js/score.js` | Scoring and the sentences about it |
| `public/js/app.js` | All the screens |
| `public/js/store.js`, `sync.js` | Results on the phone, and the optional save code |
| `worker/index.js` | Cloudflare Worker API |
| `design/icon.cjs` | The icon: the Polar World bear hugging a mirror |
