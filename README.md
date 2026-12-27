# FatFish Pop Pop · AI娘 12 级自由合成

Improved game branch (`feat/fatfish-pop-pop`) built on top of the FatFish portal (`https://fatfish.cloud.run`), serving **FatFish Pop Pop** at `/game`.

## What's New in FatFish Pop Pop

- **12 AI-Girl Characters × 12 Customizable Levels (`144`-Variant Extensible Architecture)**:
  - Structured character visual bible recorded in [`docs/ai-girls-bible.json`](docs/ai-girls-bible.json).
  - **36 live high-DPI WebP assets** in `public/ai-girls/ai-01..12/`:
    - `lv1.webp` (12 unified cloud-peek initial poses)
    - `base.webp` (12 cleaned original cat-paw portraits for Lv.2–Lv.11)
    - `lv12.webp` (12 unified starry-crown ultimate celebration poses)
  - Any of the 12 AI-girls can be placed at **any level from Lv.1 to Lv.12** via the built-in mobile **Lineup Customizer** (tap two slots to swap, shuffle, reverse, reset, plus live 3-pose preview).
- **12-Level Physics + Tactical Twists**:
  - 120Hz sub-stepped Matter.js physics with 80px anti-tunneling walls and true 1:1 circular scaling across mobile screens.
  - **Swap (换位)** before dropping + rechargeable **Pop Swirl (旋涡)** at 100% energy + **Double Lv.12 Pop Pop Supernova (+360 pts)**.
- **6 Languages + Resilient Mobile Audio + Cloud Leaderboard**:
  - `简体中文`, `繁體中文`, `English`, `日本語`, `한국어`, `Español` with browser auto-detection.
  - Synchronous 44.1kHz Web Audio + iOS silent-switch keep-alive + background-return AudioContext self-healing.
  - Zero-login IP-keyed global Top 50 leaderboard & personal match history (`/api/leaderboard`, `/api/me`, `/api/runs`, `/api/profile`) backed by Firestore REST API via Cloud Run ADC, with free custom nicknames and instant `localStorage` caching.

## Local Development

```bash
bun install        # or: npm install
bun run build      # type-check and build /game bundle to dist/
npm start          # serves / (homepage) and /game (game) on http://localhost:8080
```