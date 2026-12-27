import { useEffect, useRef } from 'react';
import { drawCreature } from '../game/creatures';

interface CreatureIconProps {
  tier: number;
  size?: number;
  className?: string;
  title?: string;
}

export function CreatureIcon({ tier, size = 32, className, title }: CreatureIconProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const px = Math.round(size * dpr);
    canvas.width = px;
    canvas.height = px;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    drawCreature(ctx, tier, size / 2, size / 2 + size * 0.02, size * 0.39, 0, 'happy', 1);
  }, [tier, size]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      title={title}
      aria-label={title}
      className={className}
      style={{ width: size, height: size, display: 'block', flexShrink: 0 }}
    />
  );
}
