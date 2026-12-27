export interface CreatureDef {
  tier: number;
  key: string;
  radius: number;
  score: number;
  bodyColor: string;
  lightColor: string;
  darkColor: string;
  rimColor: string;
  splashColor: string;
  cheekColor: string;
}

export const CREATURES: readonly CreatureDef[] = [
  {
    tier: 0,
    key: 'pearl',
    radius: 16,
    score: 1,
    bodyColor: '#38BDF8',
    lightColor: '#E0F7FF',
    darkColor: '#0284C7',
    rimColor: '#7DD3FC',
    splashColor: '#7DD3FC',
    cheekColor: '#BAE6FD'
  },
  {
    tier: 1,
    key: 'shrimp',
    radius: 21,
    score: 3,
    bodyColor: '#FF6B8B',
    lightColor: '#FFD6E0',
    darkColor: '#D6285A',
    rimColor: '#FFA6BC',
    splashColor: '#FF85A1',
    cheekColor: '#FFC2D1'
  },
  {
    tier: 2,
    key: 'clownfish',
    radius: 27,
    score: 6,
    bodyColor: '#FF8C24',
    lightColor: '#FFD791',
    darkColor: '#CC5500',
    rimColor: '#FFB86B',
    splashColor: '#FFA94D',
    cheekColor: '#FFE5B4'
  },
  {
    tier: 3,
    key: 'starfish',
    radius: 34,
    score: 10,
    bodyColor: '#FACC15',
    lightColor: '#FEF3B3',
    darkColor: '#CA8A04',
    rimColor: '#FDE047',
    splashColor: '#FDE047',
    cheekColor: '#FFADAD'
  },
  {
    tier: 4,
    key: 'jellyfish',
    radius: 42,
    score: 15,
    bodyColor: '#A855F7',
    lightColor: '#F3D9FF',
    darkColor: '#6B21A8',
    rimColor: '#D8B4FE',
    splashColor: '#C084FC',
    cheekColor: '#F5D0FE'
  },
  {
    tier: 5,
    key: 'puffer',
    radius: 51,
    score: 21,
    bodyColor: '#34D399',
    lightColor: '#D1FAE5',
    darkColor: '#059669',
    rimColor: '#6EE7B7',
    splashColor: '#5EEAD4',
    cheekColor: '#FDE68A'
  },
  {
    tier: 6,
    key: 'turtle',
    radius: 60,
    score: 28,
    bodyColor: '#14B8A6',
    lightColor: '#99F6E4',
    darkColor: '#0F766E',
    rimColor: '#5EEAD4',
    splashColor: '#2DD4BF',
    cheekColor: '#FDE68A'
  },
  {
    tier: 7,
    key: 'octopus',
    radius: 70,
    score: 36,
    bodyColor: '#EC4899',
    lightColor: '#FBCFE8',
    darkColor: '#9D174D',
    rimColor: '#F472B6',
    splashColor: '#F472B6',
    cheekColor: '#FDE047'
  },
  {
    tier: 8,
    key: 'dolphin',
    radius: 81,
    score: 45,
    bodyColor: '#0EA5E9',
    lightColor: '#BAE6FD',
    darkColor: '#0369A1',
    rimColor: '#7DD3FC',
    splashColor: '#38BDF8',
    cheekColor: '#FBCFE8'
  },
  {
    tier: 9,
    key: 'orca',
    radius: 93,
    score: 55,
    bodyColor: '#1E293B',
    lightColor: '#64748B',
    darkColor: '#0B1324',
    rimColor: '#94A3B8',
    splashColor: '#BAE6FD',
    cheekColor: '#FDA4AF'
  },
  {
    tier: 10,
    key: 'fatfish',
    radius: 107,
    score: 100,
    bodyColor: '#2563EB',
    lightColor: '#93C5FD',
    darkColor: '#1E3A8A',
    rimColor: '#F6C478',
    splashColor: '#F6C478',
    cheekColor: '#FDA4AF'
  }
] as const;

export const MAX_SPAWN_TIER = 4;
export const KING_TIER = 10;
export const DOUBLE_KING_BONUS = 300;

export type CreatureMood = 'happy' | 'blink' | 'excited' | 'worried' | 'surprised';

export function drawCreature(
  ctx: CanvasRenderingContext2D,
  tier: number,
  x: number,
  y: number,
  radius: number,
  angle = 0,
  mood: CreatureMood = 'happy',
  scale = 1
): void {
  const def = CREATURES[Math.max(0, Math.min(CREATURES.length - 1, tier))];
  const r = radius * scale;
  if (r <= 0.5) return;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Subtle exterior fins / spikes / crown accents behind body
  if (tier === 1) {
    // Shrimp cute antennae
    ctx.strokeStyle = '#FF9EBB';
    ctx.lineWidth = Math.max(1.5, r * 0.08);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-r * 0.28, -r * 0.88);
    ctx.quadraticCurveTo(-r * 0.52, -r * 1.18, -r * 0.72, -r * 1.04);
    ctx.moveTo(r * 0.28, -r * 0.88);
    ctx.quadraticCurveTo(r * 0.52, -r * 1.18, r * 0.72, -r * 1.04);
    ctx.stroke();
  } else if (tier === 2 || tier === 8 || tier === 10) {
    // Cute side pectoral fins
    ctx.fillStyle = tier === 10 ? '#F6C478' : def.lightColor;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(dir * r * 0.96, r * 0.08, r * 0.2, r * 0.13, dir * 0.35, 0, Math.PI * 2);
      ctx.fill();
    }
    if (tier === 8 || tier === 10) {
      // Top dorsal fin wave
      ctx.beginPath();
      ctx.moveTo(-r * 0.18, -r * 0.88);
      ctx.quadraticCurveTo(0, -r * 1.2, r * 0.24, -r * 0.88);
      ctx.closePath();
      ctx.fill();
    }
  } else if (tier === 5) {
    // Pufferfish cute rounded mini-spikes
    ctx.fillStyle = '#6EE7B7';
    const spikes = 10;
    for (let i = 0; i < spikes; i++) {
      const a = (Math.PI * 2 * i) / spikes;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (tier === 6) {
    // Turtle cute little side flippers
    ctx.fillStyle = '#5EEAD4';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(dir * r * 0.92, -r * 0.18, r * 0.18, r * 0.11, dir * -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(dir * r * 0.84, r * 0.45, r * 0.15, r * 0.09, dir * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Main glossy spherical ocean creature body
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.34, r * 0.08, 0, 0, r * 1.05);
  grad.addColorStop(0, def.lightColor);
  grad.addColorStop(0.58, def.bodyColor);
  grad.addColorStop(1, def.darkColor);
  ctx.fillStyle = grad;
  ctx.fill();

  // Interior species markings clipped inside sphere
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  if (tier === 0) {
    // Iridescent sea pearl inner ring
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = Math.max(1.2, r * 0.08);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.68, -2.5, -0.5);
    ctx.stroke();
  } else if (tier === 2) {
    // Clownfish crisp white stripes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.fillRect(-r * 0.78, -r, r * 0.24, r * 2);
    ctx.fillRect(r * 0.54, -r, r * 0.24, r * 2);
  } else if (tier === 3) {
    // Embossed golden 5-point starfish aura
    ctx.fillStyle = 'rgba(255, 250, 210, 0.32)';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (Math.PI * i) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? r * 0.85 : r * 0.4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
  } else if (tier === 4) {
    // Jellyfish luminous dome glow & scalloped bottom tentacles
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.35, r * 0.68, r * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(243, 217, 255, 0.55)';
    ctx.lineWidth = Math.max(2, r * 0.07);
    for (const tx of [-0.45, -0.15, 0.15, 0.45]) {
      ctx.beginPath();
      ctx.moveTo(tx * r, r * 0.52);
      ctx.quadraticCurveTo((tx + 0.08) * r, r * 0.76, tx * r, r * 1.02);
      ctx.stroke();
    }
  } else if (tier === 5) {
    // Pufferfish soft cream belly
    ctx.fillStyle = 'rgba(255, 253, 232, 0.52)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.52, r * 0.74, r * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (tier === 6) {
    // Sea turtle hexagonal shell lines
    ctx.strokeStyle = 'rgba(204, 251, 241, 0.38)';
    ctx.lineWidth = Math.max(1.8, r * 0.042);
    const hexR = r * 0.42;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      const hx = Math.cos(a) * hexR;
      const hy = Math.sin(a) * hexR - r * 0.08;
      if (i === 0) ctx.moveTo(hx, hy);
      else ctx.lineTo(hx, hy);
    }
    ctx.closePath();
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * hexR, Math.sin(a) * hexR - r * 0.08);
      ctx.lineTo(Math.cos(a) * r * 1.05, Math.sin(a) * r * 1.05 - r * 0.08);
      ctx.stroke();
    }
  } else if (tier === 7) {
    // Octopus glowing spots & curly tentacle scallops at bottom
    ctx.fillStyle = 'rgba(255, 228, 244, 0.28)';
    ctx.beginPath();
    ctx.arc(-r * 0.48, -r * 0.42, r * 0.14, 0, Math.PI * 2);
    ctx.arc(r * 0.5, -r * 0.34, r * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(157, 23, 77, 0.35)';
    for (const bx of [-0.6, -0.2, 0.2, 0.6]) {
      ctx.beginPath();
      ctx.arc(bx * r, r * 0.82, r * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (tier === 8) {
    // Dolphin pearl-white crescent belly
    ctx.fillStyle = 'rgba(240, 249, 255, 0.72)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.56, r * 0.8, r * 0.46, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (tier === 9) {
    // Star Orca crisp ivory belly & iconic eye-patches
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.58, r * 0.72, r * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-r * 0.52, -r * 0.12, r * 0.2, r * 0.11, -0.35, 0, Math.PI * 2);
    ctx.ellipse(r * 0.52, -r * 0.12, r * 0.2, r * 0.11, 0.35, 0, Math.PI * 2);
    ctx.fill();
  } else if (tier === 10) {
    // Golden FatFish King: shimmering golden scales + pearl belly + royal crown!
    const goldSheen = ctx.createRadialGradient(0, -r * 0.4, r * 0.1, 0, 0, r);
    goldSheen.addColorStop(0, 'rgba(250, 204, 21, 0.42)');
    goldSheen.addColorStop(0.6, 'rgba(56, 189, 248, 0.15)');
    goldSheen.addColorStop(1, 'rgba(30, 58, 138, 0.25)');
    ctx.fillStyle = goldSheen;
    ctx.fillRect(-r, -r, r * 2, r * 2);

    // Cream-gold belly
    ctx.fillStyle = 'rgba(254, 249, 195, 0.78)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.56, r * 0.74, r * 0.44, 0, 0, Math.PI * 2);
    ctx.fill();

    // Golden royal crown emblem at top
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = Math.max(1.5, r * 0.025);
    ctx.beginPath();
    ctx.moveTo(-r * 0.28, -r * 0.58);
    ctx.lineTo(-r * 0.22, -r * 0.84);
    ctx.lineTo(-r * 0.08, -r * 0.68);
    ctx.lineTo(0, -r * 0.89);
    ctx.lineTo(r * 0.08, -r * 0.68);
    ctx.lineTo(r * 0.22, -r * 0.84);
    ctx.lineTo(r * 0.28, -r * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Sparkling stars around FatFish King
    ctx.fillStyle = '#FEF08A';
    for (const [sx, sy] of [
      [-0.56, -0.45],
      [0.56, -0.45],
      [-0.64, 0.18],
      [0.64, 0.18]
    ]) {
      ctx.beginPath();
      ctx.arc(sx * r, sy * r, r * 0.045, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Glossy liquid bubble specular highlight
  ctx.fillStyle = 'rgba(255, 255, 255, 0.36)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.32, -r * 0.38, r * 0.24, r * 0.12, -0.62, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Bioluminescent outer rim glow
  ctx.beginPath();
  ctx.arc(0, 0, r - 0.8, 0, Math.PI * 2);
  ctx.strokeStyle = def.rimColor;
  ctx.lineWidth = tier === 10 ? Math.max(2.2, r * 0.045) : Math.max(1.4, Math.min(2.8, r * 0.05));
  ctx.stroke();

  // Adorable reactive face
  drawCreatureFace(ctx, r, def.cheekColor, mood, tier);

  ctx.restore();
}

function drawCreatureFace(
  ctx: CanvasRenderingContext2D,
  r: number,
  cheekColor: string,
  mood: CreatureMood,
  tier: number
): void {
  const eyeX = r * 0.27;
  const eyeY = r * 0.02;
  const eyeR = Math.max(1.8, r * 0.095);
  const strokeW = Math.max(1.5, r * 0.055);
  const ink = tier === 9 ? '#F8FAFC' : '#172554';

  // Rosy glowing cheeks
  ctx.fillStyle = cheekColor;
  ctx.globalAlpha = 0.68;
  ctx.beginPath();
  ctx.ellipse(-eyeX * 1.4, eyeY + r * 0.13, r * 0.13, r * 0.08, 0, 0, Math.PI * 2);
  ctx.ellipse(eyeX * 1.4, eyeY + r * 0.13, r * 0.13, r * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = strokeW;
  ctx.lineCap = 'round';

  if (mood === 'blink') {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * eyeX, eyeY + r * 0.02, eyeR * 1.1, Math.PI * 1.12, Math.PI * 1.88);
      ctx.stroke();
    }
  } else if (mood === 'excited') {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(dir * eyeX - eyeR, eyeY + eyeR * 0.35);
      ctx.lineTo(dir * eyeX, eyeY - eyeR * 0.65);
      ctx.lineTo(dir * eyeX + eyeR, eyeY + eyeR * 0.35);
      ctx.stroke();
    }
  } else if (mood === 'worried') {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * eyeX, eyeY, eyeR * 1.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tier === 9 ? '#0F172A' : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dir * eyeX - eyeR * 0.25, eyeY - eyeR * 0.25, eyeR * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
    }
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.moveTo(r * 0.5, -r * 0.28);
    ctx.quadraticCurveTo(r * 0.6, -r * 0.1, r * 0.5, -r * 0.04);
    ctx.quadraticCurveTo(r * 0.4, -r * 0.1, r * 0.5, -r * 0.28);
    ctx.fill();
  } else {
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(dir * eyeX, eyeY, eyeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tier === 9 ? '#0F172A' : '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dir * eyeX - eyeR * 0.3, eyeY - eyeR * 0.32, eyeR * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = ink;
    }
  }

  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  if (mood === 'surprised') {
    ctx.beginPath();
    ctx.arc(0, eyeY + r * 0.18, Math.max(1.8, r * 0.085), 0, Math.PI * 2);
    ctx.stroke();
  } else if (mood === 'worried') {
    ctx.beginPath();
    ctx.arc(0, eyeY + r * 0.27, r * 0.12, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (mood === 'excited' || tier === 10) {
    ctx.beginPath();
    ctx.arc(0, eyeY + r * 0.11, r * 0.16, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#F43F5E';
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, eyeY + r * 0.11, r * 0.13, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.stroke();
  }
}
