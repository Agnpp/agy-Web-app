import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef
} from 'react';
import Matter from 'matter-js';
import {
  AI_GIRL_MAP,
  DOUBLE_ULTIMATE_BONUS,
  LEVEL_SPECS,
  MAX_LEVEL_INDEX,
  MAX_SPAWN_LEVEL_INDEX,
  getOrLoadSprite,
  getVariantForLevel,
  preloadAll36Sprites,
  preloadLineupSprites,
  type AiGirlId
} from './aiGirls';
import { soundEngine } from './audio';
import type { TranslationPack } from '../i18n/translations';

export const WORLD_WIDTH = 390;
export const WORLD_HEIGHT = 524;
const WALL_THICKNESS = 14;
const BOX_LEFT = WALL_THICKNESS;
const BOX_RIGHT = WORLD_WIDTH - WALL_THICKNESS;
const BOX_BOTTOM = WORLD_HEIGHT - WALL_THICKNESS;
const DROP_Y = 44;
const DANGER_Y = 96;
const DROP_COOLDOWN_MS = 370;
const DANGER_HOLD_MS = 2200;
const GRACE_MS = 1150;
const COMBO_WINDOW_MS = 1500;

export interface GameSnapshot {
  score: number;
  currentLevelIndex: number;
  nextLevelIndex: number;
  highestLevel: number; // 0..11
  ultimateCount: number; // number of Lv.12 Ultimates created
  maxCombo: number;
  merges: number;
  tideEnergy: number; // 0..100
  canSwap: boolean;
  isGameOver: boolean;
  dangerRatio: number;
}

export interface PopPopCanvasHandle {
  restart: () => void;
  triggerSwirl: () => boolean;
  swapNext: () => boolean;
}

interface PopPopCanvasProps {
  t: TranslationPack;
  lineup: readonly AiGirlId[];
  paused: boolean;
  onSnapshot: (snap: GameSnapshot) => void;
  onGameOver: (finalSnap: GameSnapshot) => void;
  onToast: (message: string) => void;
}

interface TokenMeta {
  levelIndex: number; // 0..11
  bornAt: number;
  popUntil: number;
  excitedUntil: number;
  phaseOffset: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  decay: number;
}

interface Shockwave {
  x: number;
  y: number;
  r: number;
  maxR: number;
  color: string;
  alpha: number;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  subtext?: string;
  color: string;
  alpha: number;
  scale: number;
}

interface AmbientBubble {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
}

function pickRandomSpawnLevel(dropsCount: number): number {
  if (dropsCount < 3) {
    const r = Math.random();
    if (r < 0.45) return 0;
    if (r < 0.8) return 1;
    return 2;
  }
  const weights = [0.28, 0.25, 0.22, 0.16, 0.09];
  let roll = Math.random();
  for (let i = 0; i <= MAX_SPAWN_LEVEL_INDEX; i++) {
    roll -= weights[i];
    if (roll <= 0) return i;
  }
  return 0;
}

function clampAimX(rawX: number, levelIndex: number): number {
  const radius = LEVEL_SPECS[levelIndex].radius;
  const minX = BOX_LEFT + radius + 3;
  const maxX = BOX_RIGHT - radius - 3;
  return Math.max(minX, Math.min(maxX, rawX));
}

function createAmbientBubbles(): AmbientBubble[] {
  const list: AmbientBubble[] = [];
  for (let i = 0; i < 16; i++) {
    list.push({
      x: BOX_LEFT + 16 + Math.random() * (BOX_RIGHT - BOX_LEFT - 32),
      y: DANGER_Y + Math.random() * (BOX_BOTTOM - DANGER_Y),
      r: 2 + Math.random() * 4,
      speed: 0.22 + Math.random() * 0.4,
      drift: 0.3 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2
    });
  }
  return list;
}

function drawAiGirlMedallion(
  ctx: CanvasRenderingContext2D,
  charId: AiGirlId,
  levelIndex: number,
  x: number,
  y: number,
  radius: number,
  angle: number,
  scale: number,
  now: number,
  phaseOffset: number,
  isNearDanger: boolean,
  isExcited: boolean
): void {
  const girl = AI_GIRL_MAP[charId];
  const spec = LEVEL_SPECS[levelIndex];
  const variant = getVariantForLevel(levelIndex);
  const sprite = getOrLoadSprite(charId, variant);

  // Subtle level-specific micro-motion so every level feels distinct & alive
  let microScaleX = 1;
  let microScaleY = 1;
  let microRot = 0;
  if (spec.motionStyle === 'shy-bob') {
    microRot = Math.sin(now * 0.0055 + phaseOffset) * 0.05;
  } else if (spec.motionStyle === 'hop-pulse') {
    const p = Math.sin(now * 0.0045 + phaseOffset) * 0.025;
    microScaleX = 1 + p;
    microScaleY = 1 - p;
  } else if (spec.motionStyle === 'spark-tilt') {
    microRot = Math.sin(now * 0.004 + phaseOffset) * 0.035;
  } else if (spec.motionStyle === 'sovereign-halo') {
    const p = Math.sin(now * 0.004 + phaseOffset) * 0.018;
    microScaleX = 1 + p;
    microScaleY = 1 + p;
  }

  const r = radius * scale;
  if (r <= 1) return;

  ctx.save();
  ctx.translate(x, y);

  // Lv.12 Ultimate Golden Aura & Orbiting Sparkles behind medallion
  if (levelIndex === MAX_LEVEL_INDEX) {
    const auraGrad = ctx.createRadialGradient(0, 0, r * 0.85, 0, 0, r * 1.16);
    auraGrad.addColorStop(0, 'rgba(250, 204, 21, 0.5)');
    auraGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.25)');
    auraGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.16, 0, Math.PI * 2);
    ctx.fill();
  } else if (levelIndex >= 7 || isExcited) {
    // Soft glow halo for high tiers (Lv.8..11) or freshly merged tokens
    const auraGrad = ctx.createRadialGradient(0, 0, r * 0.86, 0, 0, r * 1.1);
    auraGrad.addColorStop(0, `${girl.glowColor}55`);
    auraGrad.addColorStop(1, `${girl.glowColor}00`);
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.rotate(angle + microRot);
  ctx.scale(microScaleX, microScaleY);

  // Crisp pure-white sticker medallion backdrop
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  // Clipped high-res AI-girl artwork
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r - 1.2, 0, Math.PI * 2);
  ctx.clip();

  if (sprite) {
    const drawSize = r * 2.04;
    ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
  } else {
    // Graceful colored fallback while sprite streams in
    const fb = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    fb.addColorStop(0, girl.glowColor);
    fb.addColorStop(1, girl.accentColor);
    ctx.fillStyle = fb;
    ctx.fillRect(-r, -r, r * 2, r * 2);
  }

  // Soft glossy top glass crescent for tactile bubble-badge finish
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.25, -r * 0.45, r * 0.42, r * 0.2, -0.35, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Signature colored outer rim
  ctx.beginPath();
  ctx.arc(0, 0, r - 1, 0, Math.PI * 2);
  if (isNearDanger) {
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = Math.max(2.4, r * 0.06);
  } else if (levelIndex === MAX_LEVEL_INDEX) {
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = Math.max(3.2, r * 0.045);
  } else if (levelIndex === 0) {
    ctx.strokeStyle = girl.glowColor;
    ctx.lineWidth = 2.2;
  } else {
    ctx.strokeStyle = girl.accentColor;
    ctx.lineWidth = Math.max(2, Math.min(3.5, r * 0.055));
  }
  ctx.stroke();

  // Worried sweat droplet when threatening the waterline
  if (isNearDanger) {
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.moveTo(r * 0.62, -r * 0.62);
    ctx.quadraticCurveTo(r * 0.78, -r * 0.36, r * 0.62, -r * 0.28);
    ctx.quadraticCurveTo(r * 0.46, -r * 0.36, r * 0.62, -r * 0.62);
    ctx.fill();
  }

  // Orbiting miniature golden stars on Lv.12 Ultimate medallions
  if (levelIndex === MAX_LEVEL_INDEX) {
    ctx.rotate(-angle); // Keep sparkles upright
    for (let i = 0; i < 4; i++) {
      const a = now * 0.0018 + (Math.PI * 2 * i) / 4;
      const sx = Math.cos(a) * (r * 0.96);
      const sy = Math.sin(a) * (r * 0.96);
      ctx.fillStyle = i % 2 === 0 ? '#FEF08A' : '#7DD3FC';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export const PopPopCanvas = forwardRef<PopPopCanvasHandle, PopPopCanvasProps>(
  function PopPopCanvas({ t, lineup, paused, onSnapshot, onGameOver, onToast }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const tRef = useRef(t);
    const lineupRef = useRef(lineup);
    const pausedRef = useRef(paused);
    const onSnapshotRef = useRef(onSnapshot);
    const onGameOverRef = useRef(onGameOver);
    const onToastRef = useRef(onToast);

    tRef.current = t;
    lineupRef.current = lineup;
    pausedRef.current = paused;
    onSnapshotRef.current = onSnapshot;
    onGameOverRef.current = onGameOver;
    onToastRef.current = onToast;

    useEffect(() => {
      preloadLineupSprites(lineup);
      preloadAll36Sprites();
    }, [lineup]);

    const stateRef = useRef<{
      engine: Matter.Engine | null;
      tokenMeta: Map<number, TokenMeta>;
      mergingIds: Set<number>;
      pendingMerges: Array<[Matter.Body, Matter.Body]>;
      particles: Particle[];
      shockwaves: Shockwave[];
      floatingTexts: FloatingText[];
      bubbles: AmbientBubble[];
      aimX: number;
      targetAimX: number;
      currentLevelIndex: number;
      nextLevelIndex: number;
      swapPopUntil: number;
      lastDropAt: number;
      dropsCount: number;
      score: number;
      highestLevel: number;
      ultimateCount: number;
      merges: number;
      comboCount: number;
      maxCombo: number;
      lastMergeAt: number;
      tideEnergy: number;
      canSwap: boolean;
      swirlVisualUntil: number;
      swirlGraceUntil: number;
      shakeAmp: number;
      dangerStartAt: number | null;
      dangerRatio: number;
      isGameOver: boolean;
      isPointerDown: boolean;
      hasDroppedOnce: boolean;
    }>({
      engine: null,
      tokenMeta: new Map(),
      mergingIds: new Set(),
      pendingMerges: [],
      particles: [],
      shockwaves: [],
      floatingTexts: [],
      bubbles: createAmbientBubbles(),
      aimX: WORLD_WIDTH / 2,
      targetAimX: WORLD_WIDTH / 2,
      currentLevelIndex: 0,
      nextLevelIndex: 1,
      swapPopUntil: 0,
      lastDropAt: 0,
      dropsCount: 0,
      score: 0,
      highestLevel: 0,
      ultimateCount: 0,
      merges: 0,
      comboCount: 0,
      maxCombo: 0,
      lastMergeAt: 0,
      tideEnergy: 100,
      canSwap: true,
      swirlVisualUntil: 0,
      swirlGraceUntil: 0,
      shakeAmp: 0,
      dangerStartAt: null,
      dangerRatio: 0,
      isGameOver: false,
      isPointerDown: false,
      hasDroppedOnce: false
    });

    const emitSnapshot = () => {
      const s = stateRef.current;
      onSnapshotRef.current({
        score: s.score,
        currentLevelIndex: s.currentLevelIndex,
        nextLevelIndex: s.nextLevelIndex,
        highestLevel: s.highestLevel,
        ultimateCount: s.ultimateCount,
        maxCombo: s.maxCombo,
        merges: s.merges,
        tideEnergy: s.tideEnergy,
        canSwap: s.canSwap,
        isGameOver: s.isGameOver,
        dangerRatio: s.dangerRatio
      });
    };

    const spawnParticles = (x: number, y: number, color: string, count: number, rainbow = false) => {
      const s = stateRef.current;
      const palette = ['#38BDF8', '#F6C478', '#C084FC', '#FB7185', '#34D399', '#FACC15'];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 1.6 + Math.random() * 4.5;
        s.particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.15,
          r: 2.5 + Math.random() * 4.2,
          color: rainbow ? palette[i % palette.length] : color,
          alpha: 1,
          decay: 0.02 + Math.random() * 0.017
        });
      }
    };

    const buildWorld = () => {
      const s = stateRef.current;
      if (s.engine) {
        Matter.World.clear(s.engine.world, false);
        Matter.Engine.clear(s.engine);
      }

      const engine = Matter.Engine.create({
        gravity: { x: 0, y: 1.48, scale: 0.001 },
        positionIterations: 8,
        velocityIterations: 6
      });

      const wallOpts: Matter.IChamferableBodyDefinition = {
        isStatic: true,
        restitution: 0.2,
        friction: 0.32,
        label: 'wall'
      };

      // Thick 80px anti-tunneling static colliders aligned cleanly to inner glass walls
      const PHYS_WALL = 80;
      const leftWall = Matter.Bodies.rectangle(
        BOX_LEFT - PHYS_WALL / 2,
        WORLD_HEIGHT / 2 + 40,
        PHYS_WALL,
        WORLD_HEIGHT + 240,
        wallOpts
      );
      const rightWall = Matter.Bodies.rectangle(
        BOX_RIGHT + PHYS_WALL / 2,
        WORLD_HEIGHT / 2 + 40,
        PHYS_WALL,
        WORLD_HEIGHT + 240,
        wallOpts
      );
      const floor = Matter.Bodies.rectangle(
        WORLD_WIDTH / 2,
        BOX_BOTTOM + PHYS_WALL / 2,
        WORLD_WIDTH + PHYS_WALL * 2,
        PHYS_WALL,
        wallOpts
      );

      Matter.World.add(engine.world, [leftWall, rightWall, floor]);

      Matter.Events.on(engine, 'collisionStart', (event) => {
        if (s.isGameOver) return;
        for (const pair of event.pairs) {
          const { bodyA, bodyB } = pair;
          if (bodyA.isStatic || bodyB.isStatic) continue;
          const metaA = s.tokenMeta.get(bodyA.id);
          const metaB = s.tokenMeta.get(bodyB.id);
          if (!metaA || !metaB) continue;
          if (metaA.levelIndex !== metaB.levelIndex) continue;
          if (s.mergingIds.has(bodyA.id) || s.mergingIds.has(bodyB.id)) continue;

          s.mergingIds.add(bodyA.id);
          s.mergingIds.add(bodyB.id);
          s.pendingMerges.push([bodyA, bodyB]);
        }
      });

      s.engine = engine;
      s.tokenMeta.clear();
      s.mergingIds.clear();
      s.pendingMerges = [];
      s.particles = [];
      s.shockwaves = [];
      s.floatingTexts = [];
      s.currentLevelIndex = 0;
      s.nextLevelIndex = 1;
      s.aimX = WORLD_WIDTH / 2;
      s.targetAimX = WORLD_WIDTH / 2;
      s.swapPopUntil = 0;
      s.lastDropAt = 0;
      s.dropsCount = 0;
      s.score = 0;
      s.highestLevel = 0;
      s.ultimateCount = 0;
      s.merges = 0;
      s.comboCount = 0;
      s.maxCombo = 0;
      s.lastMergeAt = 0;
      s.tideEnergy = 100;
      s.canSwap = true;
      s.swirlVisualUntil = 0;
      s.swirlGraceUntil = 0;
      s.shakeAmp = 0;
      s.dangerStartAt = null;
      s.dangerRatio = 0;
      s.isGameOver = false;
      s.isPointerDown = false;
      s.hasDroppedOnce = false;

      emitSnapshot();
    };

    const createTokenBody = (levelIndex: number, x: number, y: number, isMerged = false): Matter.Body => {
      const spec = LEVEL_SPECS[levelIndex];
      const clampedX = clampAimX(x, levelIndex);
      const body = Matter.Bodies.circle(clampedX, y, spec.radius, {
        restitution: 0.18,
        friction: 0.26,
        frictionAir: 0.005,
        density: 0.0014 + levelIndex * 0.00018,
        label: `ai-lv-${levelIndex + 1}`
      });
      const now = performance.now();
      stateRef.current.tokenMeta.set(body.id, {
        levelIndex,
        bornAt: now,
        popUntil: isMerged ? now + 260 : 0,
        excitedUntil: isMerged ? now + 950 : 0,
        phaseOffset: Math.random() * Math.PI * 2
      });
      return body;
    };

    const dropCurrentToken = () => {
      const s = stateRef.current;
      if (!s.engine || s.isGameOver || pausedRef.current) return;
      const now = performance.now();
      if (now - s.lastDropAt < DROP_COOLDOWN_MS) return;

      soundEngine.playDrop();
      const lv = s.currentLevelIndex;
      const dropX = clampAimX(s.targetAimX, lv);
      const body = createTokenBody(lv, dropX, DROP_Y, false);
      Matter.Body.setVelocity(body, { x: (Math.random() - 0.5) * 0.35, y: 1.9 });
      Matter.World.add(s.engine.world, body);

      s.lastDropAt = now;
      s.dropsCount += 1;
      s.hasDroppedOnce = true;
      s.canSwap = true;
      if (lv > s.highestLevel) {
        s.highestLevel = lv;
      }

      s.currentLevelIndex = s.nextLevelIndex;
      s.nextLevelIndex = pickRandomSpawnLevel(s.dropsCount);
      s.targetAimX = clampAimX(s.targetAimX, s.currentLevelIndex);
      s.aimX = clampAimX(s.aimX, s.currentLevelIndex);
      emitSnapshot();
    };

    useImperativeHandle(ref, () => ({
      restart() {
        buildWorld();
      },
      swapNext() {
        const s = stateRef.current;
        if (!s.canSwap || s.isGameOver || pausedRef.current) return false;
        const temp = s.currentLevelIndex;
        s.currentLevelIndex = s.nextLevelIndex;
        s.nextLevelIndex = temp;
        s.canSwap = false;
        s.swapPopUntil = performance.now() + 220;
        s.targetAimX = clampAimX(s.targetAimX, s.currentLevelIndex);
        s.aimX = clampAimX(s.aimX, s.currentLevelIndex);
        soundEngine.playSwap();
        emitSnapshot();
        return true;
      },
      triggerSwirl() {
        const s = stateRef.current;
        if (!s.engine || s.tideEnergy < 100 || s.isGameOver || pausedRef.current) {
          return false;
        }
        const dynamicBodies = Matter.Composite.allBodies(s.engine.world).filter((b) => !b.isStatic);
        if (dynamicBodies.length === 0) {
          return false;
        }

        const now = performance.now();
        s.tideEnergy = 0;
        s.shakeAmp = 12;
        s.swirlVisualUntil = now + 820;
        s.swirlGraceUntil = now + 1800;
        s.dangerStartAt = null;
        s.dangerRatio = 0;
        soundEngine.playSwirl();

        const cx = WORLD_WIDTH / 2;
        const cy = (DANGER_Y + BOX_BOTTOM) / 2;
        const tankSpan = Math.max(1, BOX_BOTTOM - DANGER_Y);
        const swirlDir = Math.random() < 0.5 ? 1 : -1;

        for (const b of dynamicBodies) {
          const meta = s.tokenMeta.get(b.id);
          const dx = b.position.x - cx;
          const dy = b.position.y - cy;
          const dist = Math.max(24, Math.hypot(dx, dy));
          const tx = (-dy / dist) * swirlDir;

          // Depth ratio: 1 near floor (strong high toss ~110-145px), 0 near danger line (gentle controlled shuffle)
          const depthRatio = Math.max(0, Math.min(1, (b.position.y - DANGER_Y) / tankSpan));
          const baseLift = 4.6 + depthRatio * 6.8 + Math.random() * 1.8;

          let vx = tx * 5.2 + (Math.random() - 0.5) * 4.4;
          let vy = -baseLift;

          // Subtle magnetic stir: gently nudge nearby identical AI-girls toward each other so stuck pairs can merge
          if (meta) {
            meta.excitedUntil = now + 900;
            const radius = LEVEL_SPECS[meta.levelIndex].radius;
            let nearestPartner: Matter.Body | null = null;
            let nearestDist = radius * 4.8;
            for (const other of dynamicBodies) {
              if (other.id === b.id) continue;
              const otherMeta = s.tokenMeta.get(other.id);
              if (!otherMeta || otherMeta.levelIndex !== meta.levelIndex) continue;
              const d = Math.hypot(other.position.x - b.position.x, other.position.y - b.position.y);
              if (d < nearestDist) {
                nearestDist = d;
                nearestPartner = other;
              }
            }
            if (nearestPartner && nearestDist > 1) {
              const pull = 2.4;
              vx += ((nearestPartner.position.x - b.position.x) / nearestDist) * pull;
              vy += ((nearestPartner.position.y - b.position.y) / nearestDist) * (pull * 0.45);
            }
          }

          vx = Math.max(-10, Math.min(10, vx));
          vy = Math.max(-13.2, Math.min(-3.6, vy));

          Matter.Body.setVelocity(b, { x: vx, y: vy });
          Matter.Body.setAngularVelocity(b, swirlDir * (0.08 + Math.random() * 0.16));
        }

        spawnParticles(cx, cy + 40, '#38BDF8', 24, true);
        s.shockwaves.push(
          {
            x: cx,
            y: cy + 30,
            r: 18,
            maxR: 195,
            color: '#38BDF8',
            alpha: 0.95
          },
          {
            x: cx,
            y: cy + 30,
            r: 8,
            maxR: 135,
            color: '#F6C478',
            alpha: 0.85
          }
        );
        emitSnapshot();
        return true;
      }
    }));

    useEffect(() => {
      buildWorld();

      let rafId = 0;
      let lastFrameTime = performance.now();
      let accumulator = 0;
      const FIXED_STEP = 1000 / 120;

      const processMerges = (now: number) => {
        const s = stateRef.current;
        if (!s.engine || s.pendingMerges.length === 0) return;

        const batch = s.pendingMerges.splice(0, s.pendingMerges.length);
        let changed = false;

        for (const [bodyA, bodyB] of batch) {
          const metaA = s.tokenMeta.get(bodyA.id);
          const metaB = s.tokenMeta.get(bodyB.id);
          s.mergingIds.delete(bodyA.id);
          s.mergingIds.delete(bodyB.id);
          if (!metaA || !metaB) continue;

          const lv = metaA.levelIndex;
          const midX = (bodyA.position.x + bodyB.position.x) / 2;
          const midY = (bodyA.position.y + bodyB.position.y) / 2;

          Matter.World.remove(s.engine.world, bodyA);
          Matter.World.remove(s.engine.world, bodyB);
          s.tokenMeta.delete(bodyA.id);
          s.tokenMeta.delete(bodyB.id);

          if (now - s.lastMergeAt <= COMBO_WINDOW_MS) {
            s.comboCount += 1;
          } else {
            s.comboCount = 1;
          }
          s.lastMergeAt = now;
          if (s.comboCount > s.maxCombo) {
            s.maxCombo = s.comboCount;
          }
          s.merges += 1;
          s.tideEnergy = Math.min(100, s.tideEnergy + 8 + Math.min(12, s.comboCount * 3));
          changed = true;

          const comboMult = 1 + Math.min(4, s.comboCount - 1) * 0.25;

          if (lv >= MAX_LEVEL_INDEX) {
            const gained = Math.round(DOUBLE_ULTIMATE_BONUS * comboMult);
            s.score += gained;
            s.ultimateCount += 1;
            s.tideEnergy = 100;
            s.shakeAmp = Math.max(s.shakeAmp, 14);
            soundEngine.playKingFanfare();
            spawnParticles(midX, midY, '#FACC15', 36, true);
            s.shockwaves.push({
              x: midX,
              y: midY,
              r: 26,
              maxR: 175,
              color: '#FACC15',
              alpha: 1
            });
            s.floatingTexts.push({
              x: midX,
              y: midY,
              vy: -1.3,
              text: `+${gained}`,
              subtext: '👑 LV.12 POP POP!',
              color: '#FDE047',
              alpha: 1,
              scale: 1.32
            });
            onToastRef.current(tRef.current.doubleUltimateToast);
            continue;
          }

          const nextLv = lv + 1;
          const nextSpec = LEVEL_SPECS[nextLv];
          const nextGirl = AI_GIRL_MAP[lineupRef.current[nextLv]];
          const safeY = Math.min(BOX_BOTTOM - nextSpec.radius - 2, midY);
          const mergedBody = createTokenBody(nextLv, midX, safeY, true);
          Matter.Body.setVelocity(mergedBody, { x: 0, y: -1.15 });
          Matter.World.add(s.engine.world, mergedBody);

          const gained = Math.round(nextSpec.score * comboMult);
          s.score += gained;
          if (nextLv > s.highestLevel) {
            s.highestLevel = nextLv;
          }

          if (nextLv === MAX_LEVEL_INDEX) {
            s.ultimateCount += 1;
            s.tideEnergy = 100;
            s.shakeAmp = Math.max(s.shakeAmp, 12);
            soundEngine.playKingFanfare();
            spawnParticles(midX, safeY, '#FACC15', 30, true);
            onToastRef.current(tRef.current.ultimateToast);
          } else {
            if (nextLv >= 6 || s.comboCount >= 2) {
              s.shakeAmp = Math.max(s.shakeAmp, Math.min(8, 2.4 + s.comboCount * 1.4));
            }
            soundEngine.playMerge(nextLv, s.comboCount);
            spawnParticles(midX, safeY, nextGirl.splashColor, 10 + nextLv * 2);
          }

          s.shockwaves.push({
            x: midX,
            y: safeY,
            r: nextSpec.radius * 0.5,
            maxR: nextSpec.radius * 1.65,
            color: nextGirl.splashColor,
            alpha: 0.85
          });

          const praises = tRef.current.comboPraise;
          const comboText =
            s.comboCount >= 2
              ? `${praises[Math.min(praises.length - 1, s.comboCount - 2)]} ×${s.comboCount}`
              : undefined;

          s.floatingTexts.push({
            x: Math.max(54, Math.min(WORLD_WIDTH - 54, midX)),
            y: Math.max(96, safeY - nextSpec.radius * 0.5),
            vy: -1.15,
            text: `+${gained}`,
            subtext: comboText,
            color: s.comboCount >= 2 ? '#FDE047' : '#BAE6FD',
            alpha: 1,
            scale: s.comboCount >= 2 ? 1.18 : 1
          });
        }

        if (changed) {
          emitSnapshot();
        }
      };

      const checkDangerLine = (now: number) => {
        const s = stateRef.current;
        if (!s.engine || s.isGameOver) return;

        if (now < s.swirlGraceUntil) {
          if (s.dangerStartAt !== null || s.dangerRatio !== 0) {
            s.dangerStartAt = null;
            s.dangerRatio = 0;
            emitSnapshot();
          }
          return;
        }

        let breaching = false;
        const bodies = Matter.Composite.allBodies(s.engine.world);
        for (const body of bodies) {
          if (body.isStatic) continue;
          const meta = s.tokenMeta.get(body.id);
          if (!meta) continue;
          if (now - meta.bornAt < GRACE_MS) continue;
          const r = LEVEL_SPECS[meta.levelIndex].radius;
          if (body.position.y - r < DANGER_Y) {
            breaching = true;
            break;
          }
        }

        if (breaching) {
          if (s.dangerStartAt === null) {
            s.dangerStartAt = now;
          }
          const elapsed = now - s.dangerStartAt;
          const ratio = Math.min(1, elapsed / DANGER_HOLD_MS);
          if (Math.abs(ratio - s.dangerRatio) > 0.04) {
            s.dangerRatio = ratio;
            emitSnapshot();
          }
          if (elapsed >= DANGER_HOLD_MS) {
            s.isGameOver = true;
            s.dangerRatio = 1;
            soundEngine.playGameOver();
            const finalSnap: GameSnapshot = {
              score: s.score,
              currentLevelIndex: s.currentLevelIndex,
              nextLevelIndex: s.nextLevelIndex,
              highestLevel: s.highestLevel,
              ultimateCount: s.ultimateCount,
              maxCombo: s.maxCombo,
              merges: s.merges,
              tideEnergy: s.tideEnergy,
              canSwap: s.canSwap,
              isGameOver: true,
              dangerRatio: 1
            };
            onSnapshotRef.current(finalSnap);
            onGameOverRef.current(finalSnap);
          }
        } else if (s.dangerStartAt !== null) {
          s.dangerStartAt = null;
          s.dangerRatio = 0;
          emitSnapshot();
        }
      };

      const render = (now: number) => {
        const canvas = canvasRef.current;
        const s = stateRef.current;
        if (!canvas || !s.engine) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const targetW = Math.round(WORLD_WIDTH * dpr);
        const targetH = Math.round(WORLD_HEIGHT * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }

        ctx.save();
        ctx.scale(dpr, dpr);

        if (s.shakeAmp > 0.15) {
          const sx = (Math.random() - 0.5) * s.shakeAmp;
          const sy = (Math.random() - 0.5) * s.shakeAmp * 0.7;
          ctx.translate(sx, sy);
          s.shakeAmp *= 0.86;
        } else {
          s.shakeAmp = 0;
        }

        ctx.clearRect(-20, -20, WORLD_WIDTH + 40, WORLD_HEIGHT + 40);

        // Starry cosmic-ocean glass stage matching FatFish Pop Pop
        const bgGrad = ctx.createLinearGradient(0, 0, 0, WORLD_HEIGHT);
        bgGrad.addColorStop(0, '#0F1F44');
        bgGrad.addColorStop(0.24, '#0B1836');
        bgGrad.addColorStop(1, '#071127');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

        // Soft glowing stage spotlight beams
        const rayGrad = ctx.createLinearGradient(0, DANGER_Y, 0, BOX_BOTTOM);
        rayGrad.addColorStop(0, 'rgba(125, 211, 252, 0.1)');
        rayGrad.addColorStop(1, 'rgba(192, 132, 252, 0)');
        ctx.fillStyle = rayGrad;
        for (const rx of [52, 162, 276]) {
          ctx.beginPath();
          ctx.moveTo(rx, DANGER_Y);
          ctx.lineTo(rx + 46, DANGER_Y);
          ctx.lineTo(rx + 88, BOX_BOTTOM);
          ctx.lineTo(rx + 18, BOX_BOTTOM);
          ctx.closePath();
          ctx.fill();
        }

        // Ambient floating bubbles
        for (const b of s.bubbles) {
          if (!pausedRef.current) {
            b.y -= b.speed;
            if (b.y < DANGER_Y + 4) {
              b.y = BOX_BOTTOM - 8;
              b.x = BOX_LEFT + 16 + Math.random() * (BOX_RIGHT - BOX_LEFT - 32);
            }
          }
          const bx = b.x + Math.sin(now * 0.002 + b.phase) * b.drift * 8;
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.2)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(bx, b.y, b.r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Swirl vortex overlay
        if (s.swirlVisualUntil > now) {
          const p = Math.max(0, Math.min(1, (s.swirlVisualUntil - now) / 820));
          ctx.save();
          ctx.translate(WORLD_WIDTH / 2, (DANGER_Y + BOX_BOTTOM) / 2 + 24);
          ctx.rotate((1 - p) * Math.PI * 3.5);
          ctx.lineWidth = 3.5;
          for (let ring = 0; ring < 3; ring++) {
            ctx.strokeStyle =
              ring === 1
                ? `rgba(246, 196, 120, ${(p * 0.62).toFixed(3)})`
                : `rgba(56, 189, 248, ${(p * 0.62).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(0, 0, 42 + ring * 44, ring * 0.9, ring * 0.9 + Math.PI * 1.35);
            ctx.stroke();
          }
          ctx.restore();
        }

        // Danger threshold tint & dashed line
        if (s.dangerRatio > 0) {
          const pulse = 0.08 + Math.sin(now * 0.015) * 0.06 + s.dangerRatio * 0.22;
          ctx.fillStyle = `rgba(244, 63, 94, ${pulse.toFixed(3)})`;
          ctx.fillRect(BOX_LEFT, 0, BOX_RIGHT - BOX_LEFT, DANGER_Y);
        }

        ctx.save();
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = s.dangerRatio > 0 ? 3 : 2;
        ctx.strokeStyle =
          s.dangerRatio > 0
            ? `rgba(251, 113, 133, ${(0.58 + Math.sin(now * 0.02) * 0.35).toFixed(3)})`
            : 'rgba(147, 197, 253, 0.36)';
        ctx.beginPath();
        ctx.moveTo(BOX_LEFT + 2, DANGER_Y);
        ctx.lineTo(BOX_RIGHT - 2, DANGER_Y);
        ctx.stroke();
        ctx.restore();

        if (s.dangerRatio > 0 && !s.isGameOver) {
          const barW = (BOX_RIGHT - BOX_LEFT - 32) * s.dangerRatio;
          ctx.fillStyle = '#FB7185';
          ctx.beginPath();
          ctx.roundRect(BOX_LEFT + 16, DANGER_Y - 5, barW, 5, 3);
          ctx.fill();
        }

        // Aim guide beam & hanging AI-girl preview
        const readyToDrop = !s.isGameOver && now - s.lastDropAt >= DROP_COOLDOWN_MS;
        s.aimX += (s.targetAimX - s.aimX) * 0.38;
        const clampedX = clampAimX(s.aimX, s.currentLevelIndex);

        if (!s.isGameOver) {
          const previewSpec = LEVEL_SPECS[s.currentLevelIndex];
          const previewId = lineupRef.current[s.currentLevelIndex];

          const beamGrad = ctx.createLinearGradient(0, DROP_Y, 0, BOX_BOTTOM);
          beamGrad.addColorStop(0, 'rgba(186, 230, 253, 0.72)');
          beamGrad.addColorStop(0.55, 'rgba(167, 139, 250, 0.24)');
          beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0.02)');
          ctx.save();
          ctx.strokeStyle = beamGrad;
          ctx.lineWidth = 2.5;
          ctx.setLineDash([5, 6]);
          ctx.beginPath();
          ctx.moveTo(clampedX, DROP_Y + previewSpec.radius);
          ctx.lineTo(clampedX, BOX_BOTTOM);
          ctx.stroke();
          ctx.restore();

          const bobY = readyToDrop ? Math.sin(now * 0.005) * 2.2 : 0;
          let previewScale = readyToDrop ? 1 : 0.8;
          if (s.swapPopUntil > now) {
            const sp = 1 - (s.swapPopUntil - now) / 220;
            previewScale = 0.75 + Math.sin(sp * Math.PI * 0.75) * 0.35;
          }
          ctx.save();
          ctx.globalAlpha = readyToDrop ? 1 : 0.45;
          drawAiGirlMedallion(
            ctx,
            previewId,
            s.currentLevelIndex,
            clampedX,
            DROP_Y + bobY,
            previewSpec.radius,
            0,
            previewScale,
            now,
            0,
            false,
            s.isPointerDown
          );
          ctx.restore();
        }

        if (!s.hasDroppedOnce && !s.isGameOver) {
          ctx.save();
          ctx.fillStyle = 'rgba(186, 230, 253, 0.78)';
          ctx.font = '700 14px "Nunito", system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(tRef.current.dragHint, WORLD_WIDTH / 2, WORLD_HEIGHT * 0.56);
          ctx.restore();
        }

        // Physical AI-girl tokens
        const bodies = Matter.Composite.allBodies(s.engine.world);
        for (const body of bodies) {
          if (body.isStatic) continue;
          const meta = s.tokenMeta.get(body.id);
          if (!meta) continue;
          const spec = LEVEL_SPECS[meta.levelIndex];
          const charId = lineupRef.current[meta.levelIndex];

          let scale = 1;
          if (meta.popUntil > now) {
            const p = 1 - (meta.popUntil - now) / 260;
            scale = 0.72 + Math.sin(p * Math.PI * 0.75) * 0.36;
          }

          const isNearDanger =
            now - meta.bornAt >= GRACE_MS && body.position.y - spec.radius < DANGER_Y + 12;
          const isExcited = meta.excitedUntil > now;

          drawAiGirlMedallion(
            ctx,
            charId,
            meta.levelIndex,
            body.position.x,
            body.position.y,
            spec.radius,
            body.angle,
            scale,
            now,
            meta.phaseOffset,
            isNearDanger,
            isExcited
          );
        }

        // Shockwaves
        for (let i = s.shockwaves.length - 1; i >= 0; i--) {
          const sw = s.shockwaves[i];
          sw.r += (sw.maxR - sw.r) * 0.18;
          sw.alpha -= 0.042;
          if (sw.alpha <= 0) {
            s.shockwaves.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.strokeStyle = sw.color;
          ctx.globalAlpha = sw.alpha;
          ctx.lineWidth = 4 * sw.alpha;
          ctx.beginPath();
          ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Sparkle burst particles
        for (let i = s.particles.length - 1; i >= 0; i--) {
          const pt = s.particles[i];
          pt.x += pt.vx;
          pt.y += pt.vy;
          pt.vy += 0.11;
          pt.alpha -= pt.decay;
          if (pt.alpha <= 0) {
            s.particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = pt.alpha;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.r * pt.alpha, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Floating score & combo text
        for (let i = s.floatingTexts.length - 1; i >= 0; i--) {
          const ft = s.floatingTexts[i];
          ft.y += ft.vy;
          ft.alpha -= 0.018;
          if (ft.alpha <= 0) {
            s.floatingTexts.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = Math.min(1, ft.alpha * 1.4);
          ctx.textAlign = 'center';
          ctx.font = `700 ${Math.round(20 * ft.scale)}px "Fredoka", "Nunito", sans-serif`;
          ctx.lineWidth = 4;
          ctx.strokeStyle = 'rgba(7, 19, 38, 0.9)';
          ctx.strokeText(ft.text, ft.x, ft.y);
          ctx.fillStyle = ft.color;
          ctx.fillText(ft.text, ft.x, ft.y);

          if (ft.subtext) {
            ctx.font = `800 ${Math.round(13 * ft.scale)}px "Nunito", sans-serif`;
            ctx.strokeText(ft.subtext, ft.x, ft.y - 20);
            ctx.fillStyle = '#F6C478';
            ctx.fillText(ft.subtext, ft.x, ft.y - 20);
          }
          ctx.restore();
        }

        // Luminous glass tank walls
        const glassGrad = ctx.createLinearGradient(0, DANGER_Y, 0, WORLD_HEIGHT);
        glassGrad.addColorStop(0, 'rgba(125, 211, 252, 0.34)');
        glassGrad.addColorStop(0.55, 'rgba(167, 139, 250, 0.42)');
        glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.56)');
        ctx.fillStyle = glassGrad;
        ctx.beginPath();
        ctx.roundRect(0, DANGER_Y - 10, WALL_THICKNESS, WORLD_HEIGHT - DANGER_Y + 10, [6, 6, 0, 12]);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(
          WORLD_WIDTH - WALL_THICKNESS,
          DANGER_Y - 10,
          WALL_THICKNESS,
          WORLD_HEIGHT - DANGER_Y + 10,
          [6, 6, 12, 0]
        );
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(0, WORLD_HEIGHT - WALL_THICKNESS, WORLD_WIDTH, WALL_THICKNESS, [0, 0, 14, 14]);
        ctx.fill();

        ctx.strokeStyle = 'rgba(196, 224, 255, 0.58)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(BOX_LEFT, DANGER_Y - 8);
        ctx.lineTo(BOX_LEFT, BOX_BOTTOM);
        ctx.lineTo(BOX_RIGHT, BOX_BOTTOM);
        ctx.lineTo(BOX_RIGHT, DANGER_Y - 8);
        ctx.stroke();

        ctx.restore();
      };

      const tick = (now: number) => {
        const dt = Math.min(50, now - lastFrameTime);
        lastFrameTime = now;

        const s = stateRef.current;
        if (s.engine && !pausedRef.current && !s.isGameOver) {
          accumulator += dt;
          while (accumulator >= FIXED_STEP) {
            Matter.Engine.update(s.engine, FIXED_STEP);
            accumulator -= FIXED_STEP;
          }
          processMerges(now);
          checkDangerLine(now);
        }

        render(now);
        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);

      return () => {
        window.cancelAnimationFrame(rafId);
        if (stateRef.current.engine) {
          Matter.World.clear(stateRef.current.engine.world, false);
          Matter.Engine.clear(stateRef.current.engine);
          stateRef.current.engine = null;
        }
      };
    }, []);

    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (pausedRef.current || stateRef.current.isGameOver) return;
        const active = document.activeElement;
        if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) return;

        const s = stateRef.current;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          s.targetAimX = clampAimX(s.targetAimX - 18, s.currentLevelIndex);
        } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
          e.preventDefault();
          s.targetAimX = clampAimX(s.targetAimX + 18, s.currentLevelIndex);
        } else if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') {
          e.preventDefault();
          soundEngine.unlock();
          dropCurrentToken();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const mapClientXToWorld = (clientX: number): number => {
      const canvas = canvasRef.current;
      if (!canvas) return WORLD_WIDTH / 2;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0) return WORLD_WIDTH / 2;
      return ((clientX - rect.left) / rect.width) * WORLD_WIDTH;
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
      if (pausedRef.current || stateRef.current.isGameOver) return;
      e.preventDefault();
      soundEngine.unlock();
      e.currentTarget.setPointerCapture(e.pointerId);
      const s = stateRef.current;
      s.isPointerDown = true;
      s.targetAimX = clampAimX(mapClientXToWorld(e.clientX), s.currentLevelIndex);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const s = stateRef.current;
      if (pausedRef.current || s.isGameOver) return;
      if (e.pointerType === 'mouse' || s.isPointerDown) {
        s.targetAimX = clampAimX(mapClientXToWorld(e.clientX), s.currentLevelIndex);
      }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
      const s = stateRef.current;
      if (!s.isPointerDown) return;
      e.preventDefault();
      soundEngine.unlock();
      s.isPointerDown = false;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      s.targetAimX = clampAimX(mapClientXToWorld(e.clientX), s.currentLevelIndex);
      dropCurrentToken();
    };

    const handlePointerCancel = () => {
      stateRef.current.isPointerDown = false;
    };

    const handleTouchUnlock = () => {
      soundEngine.unlock();
    };

    return (
      <canvas
        ref={canvasRef}
        className="ocean-canvas"
        aria-label={t.appTitle}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onTouchStart={handleTouchUnlock}
        onTouchEnd={handleTouchUnlock}
      />
    );
  }
);
