// Bulletproof mobile & iOS audio engine:
// - Synchronous 44.1kHz Web Audio AudioBuffer synthesis (zero async decodeAudioData lag)
// - iOS Ring/Silent switch bypass via navigator.audioSession + looping inline data-URI keep-alive <audio>
// - Zombie AudioContext recovery on background/tab/app return (visibilitychange, pagehide/pageshow, focus, statechange)
// - Frozen-clock watchdog & InvalidStateError-free HTMLAudio fallback

const SAMPLE_RATE = 44100;
const KEEP_ALIVE_RATE = 22050;

// Velvety, cozy G3-to-E5 pentatonic scale — warm marimba/water-drop register, NEVER shrill on phone speakers
const PENTATONIC_HZ = [
  196.0,   // G3
  220.0,   // A3
  246.94,  // B3
  293.66,  // D4
  329.63,  // E4
  392.0,   // G4
  440.0,   // A4
  493.88,  // B4
  523.25,  // C5
  587.33,  // D5
  622.25,  // Eb5 / soft warm crest
  659.25   // E5 (velvet ceiling — zero piercing high pitch)
];

type SoundKey =
  | 'drop'
  | 'swap'
  | 'swirl'
  | 'king'
  | 'gameover'
  | `merge-${number}`;

// Gentle 1-pole digital lowpass filter applied directly to baked PCM so BOTH Web Audio and HTMLAudio sound silky-soft
function applySoftLowpass(samples: Float32Array, cutoffHz: number, sampleRate = SAMPLE_RATE): Float32Array {
  const rc = 1 / (2 * Math.PI * cutoffHz);
  const dt = 1 / sampleRate;
  const alpha = dt / (rc + dt);
  let y = 0;
  for (let i = 0; i < samples.length; i++) {
    y = y + alpha * (samples[i] - y);
    samples[i] = y;
  }
  return samples;
}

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
  const len = Math.floor(SAMPLE_RATE * 0.095);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const progress = i / len;
    // Soft plump water-droplet plop (175Hz -> 320Hz, pillowy attack, zero sharp edge)
    const freq = 175 + Math.sin(progress * Math.PI) * 125 + progress * 45;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.012) * Math.PI);
    const decay = Math.exp(-t * 28);
    out[i] = Math.sin(phase) * attack * decay * 0.62;
  }
  return applySoftLowpass(out, 1100);
}

function synthSwapSamples(): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.095);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = t < 0.042 ? 310.0 : 415.0;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const localT = t < 0.042 ? t : t - 0.042;
    const attack = 0.5 - 0.5 * Math.cos(Math.min(1, localT / 0.01) * Math.PI);
    const env = attack * Math.exp(-localT * 32);
    out[i] = Math.sin(phase) * env * 0.54;
  }
  return applySoftLowpass(out, 1150);
}

function synthMergeSamples(noteIndex: number): Float32Array {
  const idx = Math.max(0, Math.min(PENTATONIC_HZ.length - 1, noteIndex));
  const targetFreq = PENTATONIC_HZ[idx];
  const len = Math.floor(SAMPLE_RATE * 0.21);
  const out = new Float32Array(len);
  let phase1 = 0;
  let phase2 = 0;

  // Ultra-gentle woody warmth on lower notes, pure velvet sine on higher notes
  const warm2nd = Math.max(0.03, 0.12 - idx * 0.008);

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    // Signature juicy mochi-bubble upward glide (0.64x -> 1.04x -> 1.0x): super soft & addictive!
    const glide = 1 - 0.36 * Math.exp(-t * 48) + 0.04 * Math.exp(-t * 16);
    const f1 = targetFreq * glide;
    phase1 += (Math.PI * 2 * f1) / SAMPLE_RATE;
    phase2 += (Math.PI * 2 * f1 * 2) / SAMPLE_RATE;

    // Silky 14ms raised-cosine attack removes ALL click/sharpness
    const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.014) * Math.PI);
    const decay = Math.exp(-t * 16.5);
    const tailFade = Math.min(1, (len - i) / (SAMPLE_RATE * 0.025));

    const sample =
      Math.sin(phase1) * 0.84 * decay +
      Math.sin(phase2) * warm2nd * Math.exp(-t * 32);
    out[i] = Math.max(-0.88, Math.min(0.88, sample * attack * tailFade * 0.78));
  }
  return applySoftLowpass(out, 1250);
}

function synthKingFanfareSamples(): Float32Array {
  // Warm dreamy kalimba chord arpeggio (D4 -> E5), cozy and joyful without harsh highs
  const notes = [293.66, 369.99, 440.0, 587.33, 659.25];
  const len = Math.floor(SAMPLE_RATE * 0.78);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.075 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, localT / 0.016) * Math.PI);
      const env = Math.exp(-localT * 6.8) * attack;
      const val =
        (Math.sin(Math.PI * 2 * freq * localT) * 0.78 +
          Math.sin(Math.PI * 2 * freq * 2 * localT) * 0.08) *
        env *
        0.34;
      out[i] = Math.max(-0.88, Math.min(0.88, out[i] + val));
    }
  });
  return applySoftLowpass(out, 1350);
}

function synthSwirlSamples(): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.38);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const freq = 155 + Math.sin(p * Math.PI * 2.2) * 85 + p * 185;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const env = Math.sin(p * Math.PI) * 0.62;
    out[i] = Math.sin(phase) * env;
  }
  return applySoftLowpass(out, 1100);
}

function synthGameOverSamples(): Float32Array {
  const notes = [392.0, 329.63, 293.66, 220.0];
  const len = Math.floor(SAMPLE_RATE * 0.65);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.115 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, localT / 0.016) * Math.PI);
      const env = Math.exp(-localT * 8.2) * attack;
      out[i] = Math.max(
        -0.88,
        Math.min(0.88, out[i] + Math.sin(Math.PI * 2 * freq * localT) * env * 0.36)
      );
    }
  });
  return applySoftLowpass(out, 1150);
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

      const lowpass = activeCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1400;
      lowpass.Q.value = 0.65;

      const compressor = activeCtx.createDynamicsCompressor();
      const gain = activeCtx.createGain();
      gain.gain.value = 0.92;
      gain.connect(lowpass);
      lowpass.connect(compressor);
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
