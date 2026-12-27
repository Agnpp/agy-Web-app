# FatFish · FatFish Pop (胖鱼大进化)

Personal homepage for **FatFish** (`https://fatfish.cloud.run`) bundled with **FatFish Pop (胖鱼大进化)** — an original, mobile-first, 6-language deep-sea marine creature physics merge mini-game served at `/game`.

## Highlights

- **Homepage (`/`)**: Preserved FatFish profile card (`home/index.html`, `home/avatar.jpg`) with a built-in mini-game entry card linking to `/game`.
- **Original Deep-Sea Evolution Game (`/game`)**:
  - 11 original hand-crafted Canvas 2D marine creatures (Sea Pearl → Golden FatFish King + Double King Supernova).
  - Matter.js 120Hz sub-stepped physics with zero-tunneling walls and true 1:1 circular scaling across mobile screens.
  - Tactical twists: **Swap (换位)** before dropping + rechargeable **Tide Surge / Current Swirl (潮汐充能 / 海流旋涡)**.
  - Dual-path mobile audio engine (synthesized PCM WAV buffers, iOS `audioSession.type = 'playback'`, Web Audio + HTMLAudio fallback).
- **6 Languages**: Automatic browser locale detection + instant switcher (`简体中文`, `繁體中文`, `English`, `日本語`, `한국어`, `Español`).
- **Cloud Leaderboard & History**: Instant play with optional Google Sign-In to save runs, appear on the public Global Top 50 leaderboard, edit public nickname, and view personal history (backed by Firestore with audited security rules in `firestore.rules`).

## Local Development

```bash
bun install        # or: npm install
bun run build      # type-check and build /game bundle to dist/
npm start          # starts Node.js Express server on http://localhost:8080
```

- Homepage: `http://localhost:8080/`
- Game: `http://localhost:8080/game`