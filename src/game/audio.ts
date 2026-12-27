// Dual-path mobile-first audio engine (Web Audio + pre-baked PCM WAV HTMLAudio fallback + iOS mute-switch unlock)

const SAMPLE_RATE = 22050;
const PENTATONIC_HZ = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66 // D6
];

type SoundKey =
  | 'drop'
  | 'swap'
  | 'swirl'
  | 'king'
  | 'gameover'
  | `merge-${number}`;

function encodeMonoWav(samples: Float32Array, sampleRate = SAMPLE_RATE): ArrayBuffer {
  const numSamples = samples.length;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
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
  return buffer;
}

function synthSilentWav(): ArrayBuffer {
  return encodeMonoWav(new Float32Array(Math.floor(SAMPLE_RATE * 0.05)));
}

function synthDropWav(): ArrayBuffer {
  const len = Math.floor(SAMPLE_RATE * 0.11);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const progress = i / len;
    // Playful underwater bubble bloop sweep
    const freq = 260 + Math.sin(progress * Math.PI) * 260 + progress * 140;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const env = Math.sin(Math.min(1, progress / 0.12) * Math.PI * 0.5) * Math.exp(-t * 24);
    out[i] = (Math.sin(phase) * 0.72 + Math.sin(phase * 2) * 0.16) * env * 0.65;
  }
  return encodeMonoWav(out);
}

function synthSwapWav(): ArrayBuffer {
  const len = Math.floor(SAMPLE_RATE * 0.09);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = t < 0.04 ? 540 : 760;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const env = Math.exp(-t * 32);
    out[i] = Math.sin(phase) * env * 0.55;
  }
  return encodeMonoWav(out);
}

function synthMergeWav(noteIndex: number): ArrayBuffer {
  const baseFreq = PENTATONIC_HZ[Math.max(0, Math.min(PENTATONIC_HZ.length - 1, noteIndex))];
  const len = Math.floor(SAMPLE_RATE * 0.28);
  const out = new Float32Array(len);
  let phase1 = 0;
  let phase2 = 0;
  let popPhase = 0;

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    // Slight upward pitch bend on initial pop
    const pitchLift = 1 - 0.08 * Math.exp(-t * 55);
    const f1 = baseFreq * pitchLift;
    phase1 += (Math.PI * 2 * f1) / SAMPLE_RATE;
    phase2 += (Math.PI * 2 * f1 * 2) / SAMPLE_RATE;
    popPhase += (Math.PI * 2 * (f1 * 1.5)) / SAMPLE_RATE;

    const attack = Math.min(1, t / 0.008);
    const decay = Math.exp(-t * 11.5);
    const overtoneDecay = Math.exp(-t * 22);
    const popEnv = Math.exp(-t * 48);

    const sample =
      Math.sin(phase1) * 0.62 * decay +
      Math.sin(phase2) * 0.22 * overtoneDecay +
      Math.sin(popPhase) * 0.22 * popEnv;
    out[i] = sample * attack * 0.8;
  }
  return encodeMonoWav(out);
}

function synthKingFanfareWav(): ArrayBuffer {
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  const len = Math.floor(SAMPLE_RATE * 0.72);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.068 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = Math.min(1, localT / 0.01);
      const env = Math.exp(-localT * 6.5) * attack;
      const val =
        (Math.sin(Math.PI * 2 * freq * localT) * 0.55 +
          Math.sin(Math.PI * 2 * freq * 2 * localT) * 0.22) *
        env *
        0.34;
      out[i] = Math.max(-0.95, Math.min(0.95, out[i] + val));
    }
  });
  return encodeMonoWav(out);
}

function synthSwirlWav(): ArrayBuffer {
  const len = Math.floor(SAMPLE_RATE * 0.36);
  const out = new Float32Array(len);
  let phase = 0;
  let shimmer = 0;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const freq = 220 + Math.sin(p * Math.PI * 2.5) * 140 + p * 360;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    shimmer += (Math.PI * 2 * (freq * 1.5)) / SAMPLE_RATE;
    const env = Math.sin(p * Math.PI) * 0.6;
    out[i] = (Math.sin(phase) * 0.65 + Math.sin(shimmer) * 0.35) * env;
  }
  return encodeMonoWav(out);
}

function synthGameOverWav(): ArrayBuffer {
  const notes = [440, 392, 329.63, 261.63];
  const len = Math.floor(SAMPLE_RATE * 0.65);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.11 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = Math.min(1, localT / 0.012);
      const env = Math.exp(-localT * 8.5) * attack;
      out[i] = Math.max(
        -0.95,
        Math.min(0.95, out[i] + Math.sin(Math.PI * 2 * freq * localT) * env * 0.35)
      );
    }
  });
  return encodeMonoWav(out);
}

class MobileSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;
  private initialized = false;
  private unlocked = false;

  private rawBuffers = new Map<SoundKey, ArrayBuffer>();
  private decodedBuffers = new Map<SoundKey, AudioBuffer>();
  private blobUrls = new Map<SoundKey, string>();
  private silentUrl: string | null = null;
  private silentAudio: HTMLAudioElement | null = null;
  private htmlPool: HTMLAudioElement[] = [];
  private poolCursor = 0;
  private decodingStarted = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.setupAudioSession();
      this.attachGlobalUnlockers();
    }
  }

  private setupAudioSession(): void {
    try {
      const nav = navigator as unknown as { audioSession?: { type: string } };
      if (nav.audioSession && 'type' in nav.audioSession) {
        nav.audioSession.type = 'playback';
      }
    } catch {
      // Ignore unsupported browsers
    }
  }

  private ensureAssets(): void {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    const register = (key: SoundKey, wav: ArrayBuffer) => {
      this.rawBuffers.set(key, wav);
      const blob = new Blob([wav], { type: 'audio/wav' });
      this.blobUrls.set(key, URL.createObjectURL(blob));
    };

    register('drop', synthDropWav());
    register('swap', synthSwapWav());
    register('swirl', synthSwirlWav());
    register('king', synthKingFanfareWav());
    register('gameover', synthGameOverWav());
    for (let i = 0; i < PENTATONIC_HZ.length; i++) {
      register(`merge-${i}`, synthMergeWav(i));
    }

    const silentBlob = new Blob([synthSilentWav()], { type: 'audio/wav' });
    this.silentUrl = URL.createObjectURL(silentBlob);
    const silentEl = new Audio(this.silentUrl);
    silentEl.preload = 'auto';
    silentEl.setAttribute('playsinline', 'true');
    this.silentAudio = silentEl;

    // Pre-create a small HTMLAudioElement pool for fallback playback (including iOS ringer-mute fallback)
    for (let i = 0; i < 6; i++) {
      const el = new Audio();
      el.preload = 'auto';
      el.setAttribute('playsinline', 'true');
      this.htmlPool.push(el);
    }
  }

  private attachGlobalUnlockers(): void {
    const events: Array<keyof WindowEventMap> = [
      'touchstart',
      'touchend',
      'pointerdown',
      'mousedown',
      'keydown',
      'click'
    ];
    const onGesture = () => {
      this.unlock();
    };
    for (const evt of events) {
      window.addEventListener(evt, onGesture, { capture: true, passive: true });
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (!next) {
      this.unlock();
      // Give immediate cheerful confirmation chime when unmuting
      this.playKey('swap');
    }
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    this.setupAudioSession();
    this.ensureAssets();

    // 1. Trigger HTML5 <audio> playback on gesture to activate iOS Safari media audio channel
    if (!this.unlocked && this.silentAudio) {
      this.silentAudio.currentTime = 0;
      const p = this.silentAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          this.unlocked = true;
        }).catch(() => {
          // Will retry on next gesture
        });
      }
    }

    // 2. Initialize & resume Web Audio Context
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        const compressor = this.ctx.createDynamicsCompressor();
        const gain = this.ctx.createGain();
        gain.gain.value = 0.92;
        gain.connect(compressor);
        compressor.connect(this.ctx.destination);
        this.masterGain = gain;
      }
    }

    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      // Play 1-sample silent buffer directly inside user gesture
      try {
        const tiny = this.ctx.createBuffer(1, 1, SAMPLE_RATE);
        const src = this.ctx.createBufferSource();
        src.buffer = tiny;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch {
        // Ignore if already running or blocked
      }

      if (!this.decodingStarted) {
        this.decodingStarted = true;
        void this.decodeAllBuffers();
      }
    }
  }

  private async decodeAllBuffers(): Promise<void> {
    if (!this.ctx) return;
    for (const [key, ab] of this.rawBuffers.entries()) {
      try {
        const copy = ab.slice(0);
        const audioBuf = await this.ctx.decodeAudioData(copy);
        this.decodedBuffers.set(key, audioBuf);
      } catch {
        // HTMLAudio fallback will handle this key seamlessly
      }
    }
  }

  private playHtmlFallback(key: SoundKey, volume = 0.78): void {
    const url = this.blobUrls.get(key);
    if (!url || this.htmlPool.length === 0) return;
    const el = this.htmlPool[this.poolCursor % this.htmlPool.length];
    this.poolCursor += 1;
    try {
      el.pause();
      el.src = url;
      el.volume = volume;
      el.currentTime = 0;
      void el.play().catch(() => {
        // Ignore autoplay rejection before first user tap
      });
    } catch {
      // Ignore playback error
    }
  }

  private playKey(key: SoundKey, volume = 0.85): void {
    if (this.muted) return;
    this.ensureAssets();
    this.unlock();

    const decoded = this.decodedBuffers.get(key);
    if (this.ctx && this.masterGain && this.ctx.state === 'running' && decoded) {
      try {
        const src = this.ctx.createBufferSource();
        src.buffer = decoded;
        const g = this.ctx.createGain();
        g.gain.value = volume;
        src.connect(g);
        g.connect(this.masterGain);
        src.start(0);
        return;
      } catch {
        // Fall through to HTMLAudio element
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
    this.playKey('drop', 0.78);
  }

  public playSwap(): void {
    this.playKey('swap', 0.72);
  }

  public playMerge(tier: number, combo: number): void {
    const idx = Math.min(PENTATONIC_HZ.length - 1, Math.max(0, tier + Math.min(3, combo - 1)));
    this.playKey(`merge-${idx}`, 0.92);
    this.vibrate(combo >= 2 ? 18 : 10);
  }

  public playKingFanfare(): void {
    this.playKey('king', 0.95);
    this.vibrate(35);
  }

  public playSwirl(): void {
    this.playKey('swirl', 0.85);
    this.vibrate(25);
  }

  public playGameOver(): void {
    this.playKey('gameover', 0.82);
  }
}

export const soundEngine = new MobileSoundEngine();
