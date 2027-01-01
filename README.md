# 🐻‍❄️ Skit Spanish by Polar World

<img src="public/icons/icon-512.png" width="120" alt="Logo: a polar bear relaxing in a beach chair on top of the world">

**Spanish the way each country really speaks it, out loud.**

Practice everyday **Mexican and Latin American Spanish** by acting out short skits with an AI partner. The AI plays the taquero, your compa, the mechanic; you play you. Say your lines out loud, and the app tells you word by word whether they came through.

- **Living in Mexico, every day:** 115 Mexico skits in six areas of daily life: 🏠 Casa (home & chores), 💼 Trabajo (work), 🎒 Escuela (school), 🚦 Calle (street, transport & police), 🤝 Gente (meeting people, friends & family) and 🛒 Mandados (errands: food, shopping, doctor). Laundry, the garbage truck bell, clocking in late, calling in sick, the thesis advisor, crossing the avenue, a police checkpoint, the earthquake alarm, the neighborhood posada… Recurring characters (roommate Xime, Doña Rosa next door, coworker Pepe, classmate Toño) make it one life. The other countries are a tap away (“change”).
- **Seven countries, seven dialects:** Spain, Colombia, Argentina, Peru, Chile and Puerto Rico & the Caribbean have 24 or more skits each, one for every area of life in every level, written in the local dialect: vosotros, vos, sumercé, “po”, “¿qué tú quieres?”. **How people talk** (`#/acento/es`) explains each country's sounds, grammar, habits and everyday words, with examples to hear.
- **They call you:** turn on *Llamadas* in Ajustes and the characters “call” 1–10 times a day, at surprise times between the hours you choose. It rings as a notification; you pick up the way people do there (¿Bueno?, ¿Diga?, ¿Aló?) and do a skit hands-free. On iPhone the app must be on the home screen (iOS 16.4+).
- **Four level tabs.** Inside each, the skits are grouped by area of life and shuffled daily. **Practicar** always picks something fresh: never-played skits first, then the ones with the fewest rounds, a different type from the last one, never the same skit twice in a row. Five finished skits open the next level.
- **Speaks to you** with natural Mexican, Colombian and Latin American voices (Deepgram Aura-2 on Cloudflare Workers AI).
- **Checks what you said** with Whisper: each word turns green, orange or red. Tap a word to hear it slowly. You get plain-English tips for the classic English-speaker slips: rr, ñ, pure vowels, slipping into English.
- **Slang in context**: phrases are underlined in the conversation (tap for meaning). A phrase is added to **Mis frases** once you've said it correctly, together with the line you said it in.
- **Three rounds per skit, less help each time**: 1 · *Con letra* (every word shown) → 2 · *A medias* (half the words are blanks, the slang first) → 3 · *Sin letra* (no Spanish on screen: say it your way, and any reply that makes sense in the conversation counts; an LLM on Workers AI checks the meaning).
- **Repaso (review tests)**: every phrase you've said comes back as a quick test after 1, 3, 7, 14, 30 and 60 days. You hear the line before it and answer with no Spanish on screen, using the phrase. Miss it and it comes back tomorrow.
- **Progress tracking**: current and best streak, days used, last day practiced, words learned (said correctly at least once), slang phrases, lines spoken, time talking, a practice calendar, and rounds done per skit. It's all stored in the browser, with backup and restore.
- **Built to beat the fear**: a lenient pass mark, you're never stuck (skip any line or peek at it), and help fades round by round. There's a hands-free mode, and new levels open as you go.
- Works on phones, installable, and works offline for listening. Without the speech checker, you compare your recording with the model voice by ear.

How it was designed (four approaches compared, and what was reused from the articulation app): **[docs/WORKSHOP.md](docs/WORKSHOP.md)**.

## Deploy (Cloudflare Workers, same as articulation)

```bash
npm install
npx wrangler login
npx wrangler deploy            # → https://hablar.<you>.workers.dev
npx wrangler secret put APP_PASSCODE   # optional: keep strangers off your AI quota
```

- Speech-to-text: `@cf/openai/whisper-large-v3-turbo`, forced to Spanish
- Meaning check for free replies: `@cf/meta/llama-3.3-70b-instruct-fp8-fast`
- Voices: `@cf/deepgram/aura-2-es`: Mexican (estrella, sirio, javier), Spain (carina, diana, nestor, alvaro), Colombian (celeste) and neutral Latin American (selena, aquila, used for Argentina, Peru, Chile and Puerto Rico, which have no voice of their own yet)
  - Every accent clip is recorded once and kept in KV (`VOICES`). New recordings are limited to 2,500 characters a day (variable `ACCENT_CHARS_PER_DAY`) to stay in the free allowance; past that, your own voice server (`TTS_ORIGIN`) stands in
- Calls: `worker/calls.js` (one Durable Object per device, with an alarm for the next call) and `worker/push.js` (Web Push). The secret `VAPID_PRIVATE` pairs with `VAPID_PUBLIC` in `wrangler.jsonc`; change both together (devices then sign up again when the app is opened)
- For a custom domain, add a `routes` entry in `wrangler.jsonc` (there's a commented example).
- `public/` on its own also works on any static host, with the device voice and checking by ear.

## Develop

```bash
npm test          # scoring, skit data, streaks, rounds, reviews, store, Worker judge (node:test, no deps)
npx wrangler dev  # local dev (the AI binding calls your Cloudflare account)
```

| Path | What |
|---|---|
| `public/js/data/skits.js` | Countries, the 5 types, levels, and the original 16 skits; imports the rest |
| `public/js/data/skits/` | New skits per level (`mx1.js` … `mx4.js`, and the daily-life set `mx-vida1.js` … `mx-vida4.js`), written with the compact builder in `build.js`; `npm test` checks every one |
| `public/js/pick.js` | What Practicar picks next, and the daily shuffle |
| `public/js/score.js` | Spanish normalization, word alignment, pass marks, pronunciation tips |
| `public/js/progress.js` | Streaks, rounds, hiding half the words, review schedule (pure, tested) |
| `public/js/review.js` | Finding phrases in lines, building a review session |
| `public/js/judge.js` | "Does this reply make sense?" prompt and answer parsing (Worker + tests) |
| `public/js/app.js` | Home, skit player (rounds + reviews), Progreso, Mis frases, settings |
| `public/js/data/dialects.js` | How each country talks: sounds, grammar, habits, words, phone greetings |
| `public/js/calls.js`, `worker/calls.js`, `worker/push.js` | The characters calling you: settings, schedule, notifications |
| `public/js/audio.js`, `wav.js`, `tts.js`, `api.js` | Mic, WAV and voice helpers, from articulation |
| `design/polar-world/beach/` | The current logo: one master picture per app and the banner. `cut.py` makes every size |
| `design/polar-world/` | Earlier logos. The first app icon was the bear-hug bear (`3-bear-hug.svg`); `app-icons.cjs` builds it. The one-line wordmark is `5c`/`5d` |
| `design/logo/` | The earlier beach-chair logo (no longer used) |
| `worker/index.js` | Cloudflare Worker API (`/api/health`, `/api/transcribe`, `/api/tts`, `/api/judge`) |
