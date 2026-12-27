# FatFish Pop Pop · AI娘 12 级自由合成

Improved game branch (`feat/fatfish-pop-pop`) built on top of the FatFish portal (`https://fatfish.cloud.run`), serving **FatFish Pop Pop** at `/pop-pop`.

## What's New in FatFish Pop Pop

- **12 AI-Girl Characters × 12 Customizable Levels (`144`-Variant Extensible Architecture)**:
  - Structured character visual bible recorded in [`docs/ai-girls-bible.json`](docs/ai-girls-bible.json).
  - **36 live high-DPI WebP assets** in `public/ai-girls/ai-01..12/`:
    - `lv1.webp` (12 newly generated initial baby/curious poses)
    - `base.webp` (12 spotless cleaned original AI-girl portraits for Lv.2–Lv.11)
    - `lv12.webp` (12 newly generated radiant ultimate celebration poses)
  - Any of the 12 AI-girls can be placed at **any level from Lv.1 to Lv.12** via the built-in mobile **Lineup Customizer** (tap two slots to swap, shuffle, reverse, reset, plus live 3-pose preview).
- **12-Level Physics + Tactical Twists**:
  - 120Hz sub-stepped Matter.js physics with 80px anti-tunneling walls and true 1:1 circular scaling across mobile screens.
  - **Swap (换位)** before dropping + rechargeable **Pop Swirl (旋涡)** at 100% energy + **Double Lv.12 Pop Pop Supernova (+360 pts)**.
- **6 Languages + Dual-Path Mobile Audio + Cloud Leaderboard**:
  - `简体中文`, `繁體中文`, `English`, `日本語`, `한국어`, `Español` with browser auto-detection.
  - Pre-baked PCM WAV sound engine with iOS `audioSession.type = 'playback'` and HTMLAudio fallback.
  - Dedicated Firestore `pop_pop_leaderboard` & `pop_pop_runs` collections showcasing each player's chosen Lv.12 AI-girl boss.

## Local Development

```bash
bun install        # or: npm install
bun run build      # type-check and build /pop-pop bundle to dist/
npm start          # serves / (homepage) and /pop-pop (game) on http://localhost:8080
```