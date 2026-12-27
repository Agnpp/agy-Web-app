// Bulletproof mobile & iOS audio engine:
// - Synchronous 44.1kHz Web Audio AudioBuffer synthesis (zero async decodeAudioData lag)
// - iOS Ring/Silent switch bypass via navigator.audioSession + looping inline data-URI keep-alive <audio>
// - Zombie AudioContext recovery on background/tab/app return (visibilitychange, pagehide/pageshow, focus, statechange)
// - Frozen-clock watchdog & InvalidStateError-free HTMLAudio fallback

const SAMPLE_RATE = 44100;
const KEEP_ALIVE_RATE = 22050;

// Brighter C5-based pentatonic scale so every pop cuts cleanly through small phone speakers
const PENTATONIC_HZ = [
  392.0,   // G4
  440.0,   // A4
  523.25,  // C5
  587.33,  // D5
  659.25,  // E5
  783.99,  // G5
  880.0,   // A5
  1046.5,  // C6
  1174.66, // D6
  1318.51, // E6
  1567.98, // G6
  1760.0   // A6
];

type SoundKey =
  | 'drop'
  | 'swap'
  | 'swirl'
  | 'king'
  | 'gameover'
  | `merge-${number}`;

function encodeMonoWavBase64(samples: Float32Array, sampleRate = SAMPLE_RATE): string {
  const numSamples = samples.length;
  const byteLength = 44 + numSamples * 2;
  const bytes = new Uint8Array(byteLength);
  const view = new DataView(bytes.buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, numSamples * 2, true);

  let offset = 44;
  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
    offset += 2;
  }

  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return `data:audio/wav;base64,${btoa(binary)}`;
}

function synthSilentKeepAliveSamples(): Float32Array {
  // 0.25s silent PCM loop at 22050Hz (~11 KB) to hold iOS AVAudioSession in Playback mode
  return new Float32Array(Math.floor(KEEP_ALIVE_RATE * 0.25));
}

function synthDropSamples(): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.13);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const progress = i / len;
    const freq = 340 + Math.sin(progress * Math.PI) * 280 + progress * 160;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const attack = Math.min(1, t / 0.008);
    const decay = Math.exp(-t * 22);
    const body = Math.sin(phase) * 0.72 + Math.sin(phase * 2) * 0.24 + Math.sin(phase * 3) * 0.08;
    out[i] = body * attack * decay * 0.82;
  }
  return out;
}

function synthSwapSamples(): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.12);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = t < 0.048 ? 587.33 : 880.0;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const localT = t < 0.048 ? t : t - 0.048;
    const env = Math.min(1, localT / 0.005) * Math.exp(-localT * 28);
    out[i] = (Math.sin(phase) * 0.75 + Math.sin(phase * 2) * 0.25) * env * 0.72;
  }
  return out;
}

function synthMergeSamples(noteIndex: number): Float32Array {
  const baseFreq = PENTATONIC_HZ[Math.max(0, Math.min(PENTATONIC_HZ.length - 1, noteIndex))];
  const len = Math.floor(SAMPLE_RATE * 0.3);
  const out = new Float32Array(len);
  let phase1 = 0;
  let phase2 = 0;
  let popPhase = 0;

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const pitchLift = 1 - 0.1 * Math.exp(-t * 60);
    const f1 = baseFreq * pitchLift;
    phase1 += (Math.PI * 2 * f1) / SAMPLE_RATE;
    phase2 += (Math.PI * 2 * f1 * 2) / SAMPLE_RATE;
    popPhase += (Math.PI * 2 * (f1 * 1.5)) / SAMPLE_RATE;

    const attack = Math.min(1, t / 0.006);
    const decay = Math.exp(-t * 10.5);
    const overtoneDecay = Math.exp(-t * 20);
    const popEnv = Math.exp(-t * 44);

    const sample =
      Math.sin(phase1) * 0.62 * decay +
      Math.sin(phase2) * 0.28 * overtoneDecay +
      Math.sin(popPhase) * 0.26 * popEnv;
    out[i] = Math.max(-0.96, Math.min(0.96, sample * attack * 0.9));
  }
  return out;
}

function synthKingFanfareSamples(): Float32Array {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
  const len = Math.floor(SAMPLE_RATE * 0.85);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.068 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = Math.min(1, localT / 0.008);
      const env = Math.exp(-localT * 5.8) * attack;
      const val =
        (Math.sin(Math.PI * 2 * freq * localT) * 0.56 +
          Math.sin(Math.PI * 2 * freq * 2 * localT) * 0.26) *
        env *
        0.38;
      out[i] = Math.max(-0.96, Math.min(0.96, out[i] + val));
    }
  });
  return out;
}

function synthSwirlSamples(): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.4);
  const out = new Float32Array(len);
  let phase = 0;
  let shimmer = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const freq = 320 + Math.sin(p * Math.PI * 3) * 160 + p * 460;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    shimmer += (Math.PI * 2 * (freq * 1.5)) / SAMPLE_RATE;
    const env = Math.sin(p * Math.PI) * 0.72;
    out[i] = (Math.sin(phase) * 0.65 + Math.sin(shimmer) * 0.35) * env;
  }
  return out;
}

function synthGameOverSamples(): Float32Array {
  const notes = [523.25, 440.0, 392.0, 329.63];
  const len = Math.floor(SAMPLE_RATE * 0.72);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.115 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = Math.min(1, localT / 0.01);
      const env = Math.exp(-localT * 7.5) * attack;
      const val =
        (Math.sin(Math.PI * 2 * freq * localT) * 0.7 +
          Math.sin(Math.PI * 2 * freq * 2 * localT) * 0.18) *
        env *
        0.4;
      out[i] = Math.max(-0.96, Math.min(0.96, out[i] + val));
    }
  });
  return out;
}

class MobileSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private samplesReady = false;
  private keepAlivePlaying = false;
  private keepAliveUri: string | null = null;

  // Background-return & iOS zombie-AudioContext recovery state
  private hiddenAt: number | null = null;
  private needsContextRebuild = false;
  private lastKnownCtxTime = -1;
  private lastClockCheckAt = 0;

  private rawSamples = new Map<SoundKey, Float32Array>();
  private webBuffers = new Map<SoundKey, AudioBuffer>();
  private dataUris = new Map<SoundKey, string>();
  private htmlPools = new Map<SoundKey, HTMLAudioElement[]>();
  private keepAliveAudio: HTMLAudioElement | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.setupAudioSession(false);
      this.attachGlobalListeners();
    }
  }

  private setupAudioSession(forceRefresh = false): void {
    try {
      const nav = navigator as unknown as { audioSession?: { type: string } };
      if (nav.audioSession && 'type' in nav.audioSession) {
        if (forceRefresh && nav.audioSession.type === 'playback') {
          // Toggling ambient -> playback forces iOS 17+ Safari to re-acquire AVAudioSessionCategoryPlayback
          nav.audioSession.type = 'ambient';
        }
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Ignore unsupported browsers
    }
  }

  private createKeepAliveElement(): HTMLAudioElement | null {
    if (!this.keepAliveUri || typeof window === 'undefined') return null;
    const keepEl = new Audio(this.keepAliveUri);
    keepEl.loop = true;
    keepEl.preload = 'auto';
    keepEl.volume = 1.0;
    keepEl.setAttribute('playsinline', '');
    keepEl.setAttribute('webkit-playsinline', '');
    // Track OS-initiated pauses (e.g. phone call / background / other app taking audio focus)
    keepEl.addEventListener('pause', () => {
      this.keepAlivePlaying = false;
    });
    keepEl.addEventListener('ended', () => {
      this.keepAlivePlaying = false;
    });
    keepEl.addEventListener('stalled', () => {
      this.keepAlivePlaying = false;
    });
    return keepEl;
  }

  private ensureSamples(): void {
    if (this.samplesReady || typeof window === 'undefined') return;
    this.samplesReady = true;

    this.rawSamples.set('drop', synthDropSamples());
    this.rawSamples.set('swap', synthSwapSamples());
    this.rawSamples.set('swirl', synthSwirlSamples());
    this.rawSamples.set('king', synthKingFanfareSamples());
    this.rawSamples.set('gameover', synthGameOverSamples());
    for (let i = 0; i < PENTATONIC_HZ.length; i++) {
      this.rawSamples.set(`merge-${i}`, synthMergeSamples(i));
    }

    this.keepAliveUri = encodeMonoWavBase64(synthSilentKeepAliveSamples(), KEEP_ALIVE_RATE);
    this.keepAliveAudio = this.createKeepAliveElement();
  }

  private disposeWebAudioContext(): void {
    const old = this.ctx;
    this.ctx = null;
    this.masterGain = null;
    this.webBuffers.clear();
    this.lastKnownCtxTime = -1;
    this.lastClockCheckAt = 0;
    if (old && old.state !== 'closed') {
      try {
        void old.close().catch(() => {});
      } catch {
        // Ignore close errors
      }
    }
  }

  private ensureWebAudioContext(forceRebuild = false): AudioContext | null {
    if (typeof window === 'undefined') return null;
    this.ensureSamples();

    if (forceRebuild || (this.ctx && this.ctx.state === 'closed')) {
      this.disposeWebAudioContext();
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }

      const activeCtx = this.ctx;
      activeCtx.onstatechange = () => {
        if (this.ctx !== activeCtx) return;
        const st = activeCtx.state as string;
        if (st === 'interrupted' || st === 'closed') {
          // iOS interrupted the audio session — schedule clean rebuild on next user gesture
          this.needsContextRebuild = true;
          this.keepAlivePlaying = false;
        }
      };

      const compressor = activeCtx.createDynamicsCompressor();
      const gain = activeCtx.createGain();
      gain.gain.value = 1.0;
      gain.connect(compressor);
      compressor.connect(activeCtx.destination);
      this.masterGain = gain;

      // Populate ALL AudioBuffers synchronously (< 1ms) — zero async decodeAudioData lag
      for (const [key, samples] of this.rawSamples.entries()) {
        try {
          const buf = activeCtx.createBuffer(1, samples.length, SAMPLE_RATE);
          buf.getChannelData(0).set(samples);
          this.webBuffers.set(key, buf);
        } catch {
          // Ignore individual buffer failures
        }
      }
    }

    return this.ctx;
  }

  private getOrBuildDataUri(key: SoundKey): string | null {
    const existing = this.dataUris.get(key);
    if (existing) return existing;
    const samples = this.rawSamples.get(key);
    if (!samples) return null;
    const uri = encodeMonoWavBase64(samples, SAMPLE_RATE);
    this.dataUris.set(key, uri);
    return uri;
  }

  private startKeepAlive(recreate = false): void {
    if (this.muted) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.ensureSamples();

    if (recreate || !this.keepAliveAudio) {
      this.stopKeepAlive();
      this.keepAliveAudio = this.createKeepAliveElement();
    }
    if (!this.keepAliveAudio) return;
    if (this.keepAlivePlaying && !this.keepAliveAudio.paused) return;

    try {
      const p = this.keepAliveAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this.keepAlivePlaying = true;
        }).catch(() => {
          this.keepAlivePlaying = false;
        });
      } else {
        this.keepAlivePlaying = true;
      }
    } catch {
      this.keepAlivePlaying = false;
    }
  }

  private stopKeepAlive(): void {
    if (!this.keepAliveAudio) return;
    try {
      this.keepAliveAudio.pause();
    } catch {
      // Ignore pause errors
    }
    this.keepAlivePlaying = false;
  }

  private markBackgrounded(): void {
    this.hiddenAt = Date.now();
    this.stopKeepAlive();
    if (this.ctx && this.ctx.state === 'running') {
      try {
        void this.ctx.suspend().catch(() => {});
      } catch {
        // Ignore suspend errors
      }
    }
  }

  private handleForegroundReturn(): void {
    const awayMs = this.hiddenAt !== null ? Date.now() - this.hiddenAt : 1000;
    this.hiddenAt = null;
    // On iOS Safari/WKWebView, returning after switching apps/tabs frequently leaves the old
    // AudioContext in an interrupted or frozen-clock zombie state; rebuild cleanly on next tap.
    if (awayMs >= 250 || (this.ctx && this.ctx.state !== 'running')) {
      this.needsContextRebuild = true;
    }
    if (!this.muted) {
      this.setupAudioSession(true);
      if (this.ctx && this.ctx.state !== 'running') {
        void this.ctx.resume().catch(() => {});
      }
      this.startKeepAlive(true);
    }
  }

  private attachGlobalListeners(): void {
    const events: Array<keyof WindowEventMap> = [
      'touchstart',
      'touchend',
      'pointerdown',
      'pointerup',
      'mousedown',
      'click',
      'keydown'
    ];
    const onGesture = () => {
      this.unlock();
    };
    for (const evt of events) {
      window.addEventListener(evt, onGesture, { capture: true, passive: true });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.markBackgrounded();
      } else {
        this.handleForegroundReturn();
      }
    });

    window.addEventListener('pagehide', () => {
      this.markBackgrounded();
    });

    window.addEventListener('pageshow', (e) => {
      if (e.persisted || this.hiddenAt !== null) {
        this.handleForegroundReturn();
      }
    });

    window.addEventListener('focus', () => {
      if (this.hiddenAt !== null || (this.ctx && this.ctx.state !== 'running')) {
        this.handleForegroundReturn();
      }
    });
  }

  private isAudioClockFrozen(ctx: AudioContext): boolean {
    const now = performance.now();
    if (this.lastClockCheckAt === 0) {
      this.lastKnownCtxTime = ctx.currentTime;
      this.lastClockCheckAt = now;
      return false;
    }
    const elapsedMs = now - this.lastClockCheckAt;
    if (elapsedMs < 350) {
      return false;
    }
    const deltaAudio = ctx.currentTime - this.lastKnownCtxTime;
    this.lastKnownCtxTime = ctx.currentTime;
    this.lastClockCheckAt = now;
    // If real wall-clock elapsed >= 350ms while ctx claims 'running' yet currentTime didn't advance,
    // WebKit's CoreAudio render thread has stalled (zombie AudioContext).
    return ctx.state === 'running' && deltaAudio <= 0.001;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (next) {
      this.stopKeepAlive();
    } else {
      // Force fresh recovery if user toggles sound off/on to self-heal any OS interruption
      this.needsContextRebuild = true;
      this.unlock();
      this.playKey('swap', 0.85);
    }
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    this.ensureSamples();

    let shouldRebuild = this.needsContextRebuild;
    if (!shouldRebuild && this.ctx) {
      const st = this.ctx.state as string;
      if (st === 'interrupted' || st === 'closed' || this.isAudioClockFrozen(this.ctx)) {
        shouldRebuild = true;
      }
    }

    if (shouldRebuild) {
      this.needsContextRebuild = false;
      this.setupAudioSession(true);
      if (!this.muted) {
        this.startKeepAlive(true);
      }
    } else {
      this.setupAudioSession(false);
      if (!this.muted) {
        this.startKeepAlive(false);
      }
    }

    const ctx = this.ensureWebAudioContext(shouldRebuild);
    if (ctx) {
      if (ctx.state !== 'running') {
        void ctx.resume().catch(() => {});
      }
      // Play 1-sample silent Web Audio buffer synchronously inside the gesture to wake iOS CoreAudio
      try {
        const tiny = ctx.createBuffer(1, 1, SAMPLE_RATE);
        const src = ctx.createBufferSource();
        src.buffer = tiny;
        src.connect(ctx.destination);
        src.start(0);
      } catch {
        // Ignore if blocked before first gesture
      }
    }
  }

  private playWebBuffer(key: SoundKey, volume: number): boolean {
    const ctx = this.ctx;
    const master = this.masterGain;
    const buf = this.webBuffers.get(key);
    if (!ctx || !master || !buf) return false;

    try {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.value = volume;
      src.connect(g);
      g.connect(master);
      src.start(0);
      return true;
    } catch {
      return false;
    }
  }

  private playHtmlFallback(key: SoundKey, volume = 0.85): void {
    const uri = this.getOrBuildDataUri(key);
    if (!uri) return;

    let pool = this.htmlPools.get(key);
    if (!pool) {
      pool = [];
      for (let i = 0; i < 2; i++) {
        const el = new Audio(uri);
        el.preload = 'auto';
        el.setAttribute('playsinline', '');
        el.setAttribute('webkit-playsinline', '');
        pool.push(el);
      }
      this.htmlPools.set(key, pool);
    }

    const el = pool.find((a) => a.paused || a.ended) || pool[0];
    try {
      el.volume = Math.max(0, Math.min(1, volume));
      if (el.readyState >= 1) {
        try {
          el.currentTime = 0;
        } catch {
          // Ignore seek errors on unseekable media
        }
      }
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    } catch {
      // Ignore playback errors
    }
  }

  private playKey(key: SoundKey, volume = 0.9): void {
    if (this.muted || typeof window === 'undefined') return;
    this.ensureSamples();

    let ctx = this.ensureWebAudioContext(false);
    if (ctx && (this.needsContextRebuild || this.isAudioClockFrozen(ctx))) {
      this.needsContextRebuild = false;
      this.setupAudioSession(true);
      this.startKeepAlive(true);
      ctx = this.ensureWebAudioContext(true);
    } else {
      this.setupAudioSession(false);
      this.startKeepAlive(false);
    }

    if (ctx) {
      if (ctx.state === 'running') {
        if (this.playWebBuffer(key, volume)) return;
      } else {
        void ctx
          .resume()
          .then(() => {
            if (this.muted) return;
            if (ctx && ctx.state === 'running' && this.playWebBuffer(key, volume)) {
              return;
            }
            this.playHtmlFallback(key, volume);
          })
          .catch(() => {
            if (!this.muted) this.playHtmlFallback(key, volume);
          });
        return;
      }
    }

    this.playHtmlFallback(key, volume);
  }

  private vibrate(ms: number): void {
    try {
      if (!this.muted && typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(ms);
      }
    } catch {
      // Ignore unsupported vibration API
    }
  }

  public playDrop(): void {
    this.playKey('drop', 0.85);
  }

  public playSwap(): void {
    this.playKey('swap', 0.8);
  }

  public playMerge(tier: number, combo: number): void {
    const idx = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, tier + Math.min(3, combo - 1)));
    this.playKey(`merge-${idx}`, 0.95);
    this.vibrate(combo >= 2 ? 18 : 10);
  }

  public playKingFanfare(): void {
    this.playKey('king', 1.0);
    this.vibrate(35);
  }

  public playSwirl(): void {
    this.playKey('swirl', 0.9);
    this.vibrate(25);
  }

  public playGameOver(): void {
    this.playKey('gameover', 0.88);
  }
}

export const soundEngine = new MobileSoundEngine();
