// Bulletproof mobile & iOS audio engine with 5 selectable sound styles:
// - 'mochi'    : Velvety low-register water-bubble & mochi pop (cozy, zero sharpness)
// - 'crystal'  : Crisp sparkling ocean bubble-chime (previous classic bright style)
// - 'wood'     : Warm hollow wooden marimba / kalimba (tactile & zen)
// - 'musicbox' : Delicate dreamy celesta / music-box bell
// - 'arcade'   : Soft playful retro triangle chiptune bloop
//
// Keeps synchronous 44.1kHz AudioBuffer synthesis, iOS Ring/Silent switch keep-alive loop,
// background-return zombie AudioContext self-healing, and InvalidStateError-free HTMLAudio fallback.

const SAMPLE_RATE = 44100;
const KEEP_ALIVE_RATE = 22050;
const SOUND_PACK_STORAGE_KEY = 'fatfish_pop_pop_sound_pack_v1';

export type SoundPackId = 'mochi' | 'crystal' | 'wood' | 'musicbox' | 'arcade';

export const SOUND_PACK_IDS: readonly SoundPackId[] = [
  'mochi',
  'crystal',
  'wood',
  'musicbox',
  'arcade'
] as const;

const PACK_SCALES: Record<SoundPackId, readonly number[]> = {
  mochi: [
    196.0, 220.0, 246.94, 293.66, 329.63, 392.0,
    440.0, 493.88, 523.25, 587.33, 622.25, 659.25
  ],
  crystal: [
    261.63, 293.66, 329.63, 392.0, 440.0, 523.25,
    587.33, 659.25, 783.99, 880.0, 987.77, 1046.5
  ],
  wood: [
    174.61, 196.0, 220.0, 261.63, 293.66, 349.23,
    392.0, 440.0, 523.25, 587.33, 659.25, 698.46
  ],
  musicbox: [
    261.63, 293.66, 329.63, 392.0, 440.0, 523.25,
    587.33, 659.25, 739.99, 783.99, 830.61, 880.0
  ],
  arcade: [
    261.63, 293.66, 329.63, 392.0, 440.0, 523.25,
    587.33, 659.25, 739.99, 783.99, 880.0, 932.33
  ]
};

const PACK_LOWPASS_HZ: Record<SoundPackId, number> = {
  mochi: 1400,
  crystal: 2650,
  wood: 1750,
  musicbox: 2450,
  arcade: 2250
};

type SoundKey =
  | 'drop'
  | 'swap'
  | 'swirl'
  | 'king'
  | 'gameover'
  | `merge-${number}`;

function isValidSoundPack(raw: unknown): raw is SoundPackId {
  return typeof raw === 'string' && (SOUND_PACK_IDS as readonly string[]).includes(raw);
}

function loadSavedSoundPack(): SoundPackId {
  if (typeof window === 'undefined') return 'mochi';
  try {
    const raw = window.localStorage.getItem(SOUND_PACK_STORAGE_KEY);
    if (isValidSoundPack(raw)) return raw;
  } catch {
    // Ignore storage errors
  }
  return 'mochi';
}

function saveSoundPackPreference(pack: SoundPackId): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SOUND_PACK_STORAGE_KEY, pack);
  } catch {
    // Ignore storage errors
  }
}

// Gentle 1-pole digital lowpass applied to baked PCM so Web Audio and HTMLAudio match identically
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

function triangleWave(phase: number): number {
  const norm = ((phase / (Math.PI * 2)) % 1 + 1) % 1;
  return norm < 0.5 ? 4 * norm - 1 : 3 - 4 * norm;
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
  return new Float32Array(Math.floor(KEEP_ALIVE_RATE * 0.25));
}

// --- Pack-Aware Synthesizers ---

function synthDropForPack(pack: SoundPackId): Float32Array {
  if (pack === 'crystal') {
    const len = Math.floor(SAMPLE_RATE * 0.11);
    const out = new Float32Array(len);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const p = i / len;
      const freq = 260 + Math.sin(p * Math.PI) * 250 + p * 130;
      phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
      const env = Math.sin(Math.min(1, p / 0.12) * Math.PI * 0.5) * Math.exp(-t * 24);
      out[i] = (Math.sin(phase) * 0.75 + Math.sin(phase * 2) * 0.16) * env * 0.68;
    }
    return applySoftLowpass(out, 2400);
  }

  if (pack === 'wood') {
    const len = Math.floor(SAMPLE_RATE * 0.085);
    const out = new Float32Array(len);
    let phase = 0;
    let knock = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const freq = 210 + 95 * Math.exp(-t * 45);
      phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
      knock += (Math.PI * 2 * freq * 3.8) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.005) * Math.exp(-t * 36);
      out[i] = (Math.sin(phase) * 0.8 + Math.sin(knock) * 0.18 * Math.exp(-t * 140)) * env * 0.68;
    }
    return applySoftLowpass(out, 1500);
  }

  if (pack === 'musicbox') {
    const len = Math.floor(SAMPLE_RATE * 0.12);
    const out = new Float32Array(len);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      phase += (Math.PI * 2 * 392.0) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.01) * Math.PI);
      const env = attack * Math.exp(-t * 24);
      out[i] = (Math.sin(phase) * 0.82 + Math.sin(phase * 2) * 0.16 * Math.exp(-t * 40)) * env * 0.52;
    }
    return applySoftLowpass(out, 2100);
  }

  if (pack === 'arcade') {
    const len = Math.floor(SAMPLE_RATE * 0.09);
    const out = new Float32Array(len);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const p = i / len;
      const freq = 340 - p * 130;
      phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
      const env = Math.min(1, t / 0.006) * Math.exp(-t * 26);
      out[i] = (triangleWave(phase) * 0.72 + Math.sin(phase) * 0.28) * env * 0.58;
    }
    return applySoftLowpass(out, 1900);
  }

  // Default: 'mochi' — velvety water-droplet plop
  const len = Math.floor(SAMPLE_RATE * 0.095);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const p = i / len;
    const freq = 175 + Math.sin(p * Math.PI) * 125 + p * 45;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.012) * Math.PI);
    const decay = Math.exp(-t * 28);
    out[i] = Math.sin(phase) * attack * decay * 0.62;
  }
  return applySoftLowpass(out, 1100);
}

function synthSwapForPack(pack: SoundPackId): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.1);
  const out = new Float32Array(len);
  let phase = 0;
  const fA = pack === 'crystal' ? 520 : pack === 'arcade' ? 392 : pack === 'musicbox' ? 440 : 310;
  const fB = pack === 'crystal' ? 740 : pack === 'arcade' ? 587 : pack === 'musicbox' ? 587 : 415;

  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const freq = t < 0.044 ? fA : fB;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    const localT = t < 0.044 ? t : t - 0.044;
    const attack = 0.5 - 0.5 * Math.cos(Math.min(1, localT / 0.009) * Math.PI);
    const env = attack * Math.exp(-localT * 30);
    const wave = pack === 'arcade' ? triangleWave(phase) * 0.7 + Math.sin(phase) * 0.3 : Math.sin(phase);
    out[i] = wave * env * 0.56;
  }
  return applySoftLowpass(out, PACK_LOWPASS_HZ[pack]);
}

function synthMergeForPack(pack: SoundPackId, noteIndex: number): Float32Array {
  const scale = PACK_SCALES[pack];
  const idx = Math.max(0, Math.min(scale.length - 1, noteIndex));
  const targetFreq = scale[idx];

  if (pack === 'crystal') {
    // Classic bright bubble-pop chime
    const len = Math.floor(SAMPLE_RATE * 0.27);
    const out = new Float32Array(len);
    let p1 = 0;
    let p2 = 0;
    let pPop = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const lift = 1 - 0.08 * Math.exp(-t * 55);
      const f1 = targetFreq * lift;
      p1 += (Math.PI * 2 * f1) / SAMPLE_RATE;
      p2 += (Math.PI * 2 * f1 * 2) / SAMPLE_RATE;
      pPop += (Math.PI * 2 * f1 * 1.5) / SAMPLE_RATE;
      const attack = Math.min(1, t / 0.008);
      const sample =
        Math.sin(p1) * 0.64 * Math.exp(-t * 11.5) +
        Math.sin(p2) * 0.2 * Math.exp(-t * 22) +
        Math.sin(pPop) * 0.18 * Math.exp(-t * 48);
      out[i] = Math.max(-0.92, Math.min(0.92, sample * attack * 0.8));
    }
    return applySoftLowpass(out, 2500);
  }

  if (pack === 'wood') {
    // Cozy hollow marimba / kalimba woody pop
    const len = Math.floor(SAMPLE_RATE * 0.23);
    const out = new Float32Array(len);
    let p1 = 0;
    let p4 = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const f1 = targetFreq * (1 + 0.015 * Math.exp(-t * 90));
      p1 += (Math.PI * 2 * f1) / SAMPLE_RATE;
      p4 += (Math.PI * 2 * f1 * 3.98) / SAMPLE_RATE; // Classic marimba rosewood bar overtone
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.007) * Math.PI);
      const body = Math.sin(p1) * 0.86 * Math.exp(-t * 15);
      const mallet = Math.sin(p4) * 0.2 * Math.exp(-t * 110);
      const tailFade = Math.min(1, (len - i) / (SAMPLE_RATE * 0.02));
      out[i] = Math.max(-0.9, Math.min(0.9, (body + mallet) * attack * tailFade * 0.82));
    }
    return applySoftLowpass(out, 1650);
  }

  if (pack === 'musicbox') {
    // Dreamy delicate celesta / music-box tine
    const len = Math.floor(SAMPLE_RATE * 0.34);
    const out = new Float32Array(len);
    let p1 = 0;
    let p2 = 0;
    let p3 = 0;
    const highSoftener = Math.max(0.4, 1 - idx * 0.045);
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      p1 += (Math.PI * 2 * targetFreq) / SAMPLE_RATE;
      p2 += (Math.PI * 2 * targetFreq * 2) / SAMPLE_RATE;
      p3 += (Math.PI * 2 * targetFreq * 3.01) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.01) * Math.PI);
      const sample =
        Math.sin(p1) * 0.72 * Math.exp(-t * 7.8) +
        Math.sin(p2) * 0.18 * highSoftener * Math.exp(-t * 14) +
        Math.sin(p3) * 0.08 * highSoftener * Math.exp(-t * 28);
      const tailFade = Math.min(1, (len - i) / (SAMPLE_RATE * 0.035));
      out[i] = Math.max(-0.88, Math.min(0.88, sample * attack * tailFade * 0.74));
    }
    return applySoftLowpass(out, 2300);
  }

  if (pack === 'arcade') {
    // Cute retro 2-step coin/pop triangle chiptune
    const len = Math.floor(SAMPLE_RATE * 0.19);
    const out = new Float32Array(len);
    let phase = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SAMPLE_RATE;
      const f = t < 0.045 ? targetFreq * 0.8 : targetFreq * 1.12;
      phase += (Math.PI * 2 * f) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.008) * Math.PI);
      const decay = Math.exp(-t * 15);
      const tailFade = Math.min(1, (len - i) / (SAMPLE_RATE * 0.02));
      const wave = triangleWave(phase) * 0.68 + Math.sin(phase) * 0.32;
      out[i] = Math.max(-0.88, Math.min(0.88, wave * attack * decay * tailFade * 0.72));
    }
    return applySoftLowpass(out, 2100);
  }

  // Default: 'mochi' — velvety plush mochi-droplet pop
  const len = Math.floor(SAMPLE_RATE * 0.21);
  const out = new Float32Array(len);
  let p1 = 0;
  let p2 = 0;
  const warm2nd = Math.max(0.03, 0.12 - idx * 0.008);
  for (let i = 0; i < len; i++) {
    const t = i / SAMPLE_RATE;
    const glide = 1 - 0.36 * Math.exp(-t * 48) + 0.04 * Math.exp(-t * 16);
    const f1 = targetFreq * glide;
    p1 += (Math.PI * 2 * f1) / SAMPLE_RATE;
    p2 += (Math.PI * 2 * f1 * 2) / SAMPLE_RATE;
    const attack = 0.5 - 0.5 * Math.cos(Math.min(1, t / 0.014) * Math.PI);
    const decay = Math.exp(-t * 16.5);
    const tailFade = Math.min(1, (len - i) / (SAMPLE_RATE * 0.025));
    const sample =
      Math.sin(p1) * 0.84 * decay +
      Math.sin(p2) * warm2nd * Math.exp(-t * 32);
    out[i] = Math.max(-0.88, Math.min(0.88, sample * attack * tailFade * 0.78));
  }
  return applySoftLowpass(out, 1250);
}

function synthKingFanfareForPack(pack: SoundPackId): Float32Array {
  const notes =
    pack === 'crystal'
      ? [392.0, 493.88, 587.33, 783.99, 1046.5]
      : pack === 'arcade'
        ? [392.0, 493.88, 587.33, 783.99, 880.0]
        : [293.66, 369.99, 440.0, 587.33, 659.25];
  const len = Math.floor(SAMPLE_RATE * 0.78);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.072 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, localT / 0.014) * Math.PI);
      const env = Math.exp(-localT * 6.5) * attack;
      const ph = Math.PI * 2 * freq * localT;
      const core =
        pack === 'arcade'
          ? triangleWave(ph) * 0.7 + Math.sin(ph) * 0.3
          : Math.sin(ph) * 0.78 + Math.sin(ph * 2) * (pack === 'crystal' ? 0.16 : 0.09);
      out[i] = Math.max(-0.88, Math.min(0.88, out[i] + core * env * 0.34));
    }
  });
  return applySoftLowpass(out, PACK_LOWPASS_HZ[pack]);
}

function synthSwirlForPack(pack: SoundPackId): Float32Array {
  const len = Math.floor(SAMPLE_RATE * 0.38);
  const out = new Float32Array(len);
  let phase = 0;
  let shimmer = 0;
  const baseHz = pack === 'crystal' ? 210 : pack === 'arcade' ? 220 : 155;
  const riseHz = pack === 'crystal' ? 310 : pack === 'arcade' ? 280 : 185;
  for (let i = 0; i < len; i++) {
    const p = i / len;
    const freq = baseHz + Math.sin(p * Math.PI * 2.2) * 90 + p * riseHz;
    phase += (Math.PI * 2 * freq) / SAMPLE_RATE;
    shimmer += (Math.PI * 2 * freq * 1.5) / SAMPLE_RATE;
    const env = Math.sin(p * Math.PI) * 0.62;
    const body =
      pack === 'arcade'
        ? triangleWave(phase) * 0.75 + Math.sin(phase) * 0.25
        : pack === 'crystal'
          ? Math.sin(phase) * 0.7 + Math.sin(shimmer) * 0.25
          : Math.sin(phase);
    out[i] = body * env;
  }
  return applySoftLowpass(out, Math.min(1800, PACK_LOWPASS_HZ[pack]));
}

function synthGameOverForPack(pack: SoundPackId): Float32Array {
  const notes = pack === 'crystal' ? [440.0, 392.0, 329.63, 261.63] : [392.0, 329.63, 293.66, 220.0];
  const len = Math.floor(SAMPLE_RATE * 0.65);
  const out = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const startSample = Math.floor(idx * 0.115 * SAMPLE_RATE);
    for (let i = startSample; i < len; i++) {
      const localT = (i - startSample) / SAMPLE_RATE;
      const attack = 0.5 - 0.5 * Math.cos(Math.min(1, localT / 0.015) * Math.PI);
      const env = Math.exp(-localT * 8.0) * attack;
      const ph = Math.PI * 2 * freq * localT;
      const core = pack === 'arcade' ? triangleWave(ph) * 0.7 + Math.sin(ph) * 0.3 : Math.sin(ph);
      out[i] = Math.max(-0.88, Math.min(0.88, out[i] + core * env * 0.36));
    }
  });
  return applySoftLowpass(out, Math.min(1800, PACK_LOWPASS_HZ[pack]));
}

function buildPackSamples(pack: SoundPackId): Map<SoundKey, Float32Array> {
  const map = new Map<SoundKey, Float32Array>();
  map.set('drop', synthDropForPack(pack));
  map.set('swap', synthSwapForPack(pack));
  map.set('swirl', synthSwirlForPack(pack));
  map.set('king', synthKingFanfareForPack(pack));
  map.set('gameover', synthGameOverForPack(pack));
  for (let i = 0; i < 12; i++) {
    map.set(`merge-${i}`, synthMergeForPack(pack, i));
  }
  return map;
}

class MobileSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private masterLowpass: BiquadFilterNode | null = null;
  private muted = false;
  private packId: SoundPackId = loadSavedSoundPack();
  private keepAlivePlaying = false;
  private keepAliveUri: string | null = null;

  // Background-return & iOS zombie-AudioContext recovery state
  private hiddenAt: number | null = null;
  private needsContextRebuild = false;
  private lastKnownCtxTime = -1;
  private lastClockCheckAt = 0;

  private packSamplesCache = new Map<SoundPackId, Map<SoundKey, Float32Array>>();
  private webBuffers = new Map<SoundKey, AudioBuffer>();
  private dataUris = new Map<string, string>();
  private htmlPools = new Map<string, HTMLAudioElement[]>();
  private keepAliveAudio: HTMLAudioElement | null = null;
  private previewTimer: number | null = null;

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

  private getActivePackSamples(): Map<SoundKey, Float32Array> {
    let packMap = this.packSamplesCache.get(this.packId);
    if (!packMap) {
      packMap = buildPackSamples(this.packId);
      this.packSamplesCache.set(this.packId, packMap);
    }
    return packMap;
  }

  private ensureKeepAlive(): void {
    if (typeof window === 'undefined') return;
    if (!this.keepAliveUri) {
      this.keepAliveUri = encodeMonoWavBase64(synthSilentKeepAliveSamples(), KEEP_ALIVE_RATE);
    }
    if (!this.keepAliveAudio) {
      this.keepAliveAudio = this.createKeepAliveElement();
    }
  }

  private loadActiveBuffersIntoContext(ctx: AudioContext): void {
    this.webBuffers.clear();
    const packMap = this.getActivePackSamples();
    for (const [key, samples] of packMap.entries()) {
      try {
        const buf = ctx.createBuffer(1, samples.length, SAMPLE_RATE);
        buf.getChannelData(0).set(samples);
        this.webBuffers.set(key, buf);
      } catch {
        // Ignore individual buffer failures
      }
    }
    if (this.masterLowpass) {
      this.masterLowpass.frequency.value = PACK_LOWPASS_HZ[this.packId];
    }
  }

  private disposeWebAudioContext(): void {
    const old = this.ctx;
    this.ctx = null;
    this.masterGain = null;
    this.masterLowpass = null;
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
    this.ensureKeepAlive();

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
          this.needsContextRebuild = true;
          this.keepAlivePlaying = false;
        }
      };

      const lowpass = activeCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = PACK_LOWPASS_HZ[this.packId];
      lowpass.Q.value = 0.65;

      const compressor = activeCtx.createDynamicsCompressor();
      const gain = activeCtx.createGain();
      gain.gain.value = 0.92;
      gain.connect(lowpass);
      lowpass.connect(compressor);
      compressor.connect(activeCtx.destination);
      this.masterGain = gain;
      this.masterLowpass = lowpass;

      this.loadActiveBuffersIntoContext(activeCtx);
    }

    return this.ctx;
  }

  private getOrBuildDataUri(key: SoundKey): string | null {
    const cacheKey = `${this.packId}:${key}`;
    const existing = this.dataUris.get(cacheKey);
    if (existing) return existing;
    const samples = this.getActivePackSamples().get(key);
    if (!samples) return null;
    const uri = encodeMonoWavBase64(samples, SAMPLE_RATE);
    this.dataUris.set(cacheKey, uri);
    return uri;
  }

  private startKeepAlive(recreate = false): void {
    if (this.muted) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.ensureKeepAlive();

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
    return ctx.state === 'running' && deltaAudio <= 0.001;
  }

  public getPack(): SoundPackId {
    return this.packId;
  }

  public setPack(nextPack: SoundPackId, playDemo = true): void {
    if (!isValidSoundPack(nextPack)) return;
    this.packId = nextPack;
    saveSoundPackPreference(nextPack);
    if (this.muted) {
      this.muted = false;
    }
    this.unlock();
    if (this.ctx) {
      this.loadActiveBuffersIntoContext(this.ctx);
    }
    if (playDemo) {
      this.playPreview();
    }
  }

  public playPreview(): void {
    if (this.muted || typeof window === 'undefined') return;
    if (this.previewTimer !== null) {
      window.clearTimeout(this.previewTimer);
      this.previewTimer = null;
    }
    this.playKey('merge-2', 0.9);
    this.previewTimer = window.setTimeout(() => {
      this.previewTimer = null;
      if (!this.muted) {
        this.playKey('merge-5', 0.95);
      }
    }, 135);
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (next) {
      this.stopKeepAlive();
    } else {
      this.needsContextRebuild = true;
      this.unlock();
      this.playKey('merge-2', 0.88);
    }
  }

  public unlock(): void {
    if (typeof window === 'undefined') return;
    this.ensureKeepAlive();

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

    const poolKey = `${this.packId}:${key}`;
    let pool = this.htmlPools.get(poolKey);
    if (!pool) {
      pool = [];
      for (let i = 0; i < 2; i++) {
        const el = new Audio(uri);
        el.preload = 'auto';
        el.setAttribute('playsinline', '');
        el.setAttribute('webkit-playsinline', '');
        pool.push(el);
      }
      this.htmlPools.set(poolKey, pool);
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
    this.ensureKeepAlive();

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
    const idx = Math.min(11, Math.max(0, tier + Math.min(3, combo - 1)));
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
