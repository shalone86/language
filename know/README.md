# 🪞 Know You by Polar World

Short, friendly tests that teach people about themselves. A polar bear is the teacher: it asks, explains what the answers mean, and gives one thing to try.

- **🏕️ Loner or people person?** 12 scored questions + 3 everyday situations. Measures wanting company and feeling at ease with people *separately*, so "likes being alone" isn't confused with "shy".
- **🌤️ Optimist or worrier?** 14 scored questions + 4 everyday situations. Hope and worry measured separately (you can have both).
- **🗂️ Planner or go with the flow?**, **🌊 How do you handle stress?** and **🤝 How do you treat people?** 12 scored questions + 3 everyday situations each: thinking it through vs. follow-through, getting overwhelmed vs. temper, and giving vs. how you handle conflict.
- **🧠 What is my brain good at?** 16 puzzles: patterns, words & logic, memory, numbers. New puzzles each time for everything but words, which are drawn from a pool. Shows strong spots and teaches the trick behind each puzzle. **Not an IQ test, and never gives an IQ number.**
- Each personality test has 9 possible results, each with what it means, what it's good for, what to watch for, and something to try this week. Retakes show what changed.
- **The bear calls you**, 1–10 times a day between the hours you choose (Settings → Calls): a two-minute check-in with one of 18 small topics, and a follow-up on your last "try this". The bear talks and you tap. Answers on calls aren't saved.
- High worry, feeling overwhelmed or very low hope adds a gentle note about getting support.

**Where the questions come from:** scored questions are word-for-word items from the [International Personality Item Pool](https://ipip.ori.org) (public domain, free for any use): Gregariousness, Friendliness, Anxiety, Cautiousness, Self-Discipline, Vulnerability, Anger, Altruism and Cooperation (all shortened), and Hope/Optimism. The everyday situations and all the advice were written for this app. They aren't scored.

**Privacy:** results stay on the phone. An online copy exists only if the person taps "Get a save code", and it holds results, not single answers. "Delete my results" also deletes the online copy.

## Deploy

```bash
npm run deploy:know          # from the repo root → https://know.shalonely.com
```

Uses Workers AI (the bear's voice), a KV namespace for save codes, and a Durable Object per device for calls. The secret `VAPID_PRIVATE` pairs with `VAPID_PUBLIC` in `wrangler.jsonc`.

| Path | What |
|---|---|
| `public/js/data/tests.js`, `tests2.js` | The personality questions, results and advice |
| `public/js/data/checkins.js` | What the bear calls about |
| `public/js/calls.js`, `callui.js`, `../worker/calls.js` | Calls (the first two are copies shared with Skit Stocks; the server part is shared by all three apps) |
| `public/js/puzzles.js` | The puzzle makers, areas and tips |
| `public/js/score.js` | Scoring and the sentences about it |
| `public/js/app.js` | All the screens |
| `public/js/store.js`, `sync.js` | Results on the phone, and the optional save code |
| `worker/index.js` | Cloudflare Worker API |
| `../design/polar-world/beach/` | The icon and banner |
