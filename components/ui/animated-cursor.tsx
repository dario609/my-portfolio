"use client";

import { useEffect, useRef, useState } from "react";

type TrailPoint = {
  x: number;
  y: number;
  t: number;
  speed: number;
};

type Vec2 = { x: number; y: number };

function canUseFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function catmullRom(p0: Vec2, p1: Vec2, p2: Vec2, p3: Vec2, t: number): Vec2 {
  const t2 = t * t;
  const t3 = t2 * t;

  return {
    x:
      0.5 *
      ((2 * p1.x) +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
    y:
      0.5 *
      ((2 * p1.y) +
        (-p0.y + p2.y) * t +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
  };
}

function smoothPoints(points: TrailPoint[]) {
  if (points.length < 2) return points.map(({ x, y, t, speed }) => ({ x, y, t, speed }));

  const out: TrailPoint[] = [];

  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const steps = i === points.length - 2 ? 10 : 8;

    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      const pos = catmullRom(p0, p1, p2, p3, t);
      out.push({
        x: pos.x,
        y: pos.y,
        t: lerp(p1.t, p2.t, t),
        speed: lerp(p1.speed, p2.speed, t),
      });
    }
  }

  const last = points[points.length - 1];
  out.push({ ...last });
  return out;
}

function getNormal(points: TrailPoint[], index: number) {
  const prev = points[Math.max(0, index - 1)];
  const next = points[Math.min(points.length - 1, index + 1)];
  const dx = next.x - prev.x;
  const dy = next.y - prev.y;
  const length = Math.hypot(dx, dy) || 1;
  return { x: -dy / length, y: dx / length };
}

function gradientForRibbon(ctx: CanvasRenderingContext2D, start: Vec2, end: Vec2) {
  const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
  gradient.addColorStop(0, "rgba(86, 232, 255, 0.04)");
  gradient.addColorStop(0.1, "rgba(86, 232, 255, 0.22)");
  gradient.addColorStop(0.3, "rgba(98, 128, 255, 0.24)");
  gradient.addColorStop(0.5, "rgba(155, 88, 255, 0.25)");
  gradient.addColorStop(0.68, "rgba(255, 94, 194, 0.27)");
  gradient.addColorStop(0.86, "rgba(255, 103, 122, 0.26)");
  gradient.addColorStop(1, "rgba(255, 184, 65, 0.24)");
  return gradient;
}

function strokeGradient(ctx: CanvasRenderingContext2D, start: Vec2, end: Vec2) {
  const gradient = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
  gradient.addColorStop(0, "rgba(86, 232, 255, 0.16)");
  gradient.addColorStop(0.16, "rgba(103, 182, 255, 0.36)");
  gradient.addColorStop(0.48, "rgba(181, 97, 255, 0.34)");
  gradient.addColorStop(0.72, "rgba(255, 80, 178, 0.34)");
  gradient.addColorStop(0.88, "rgba(255, 119, 86, 0.38)");
  gradient.addColorStop(1, "rgba(255, 198, 69, 0.32)");
  return gradient;
}

function drawRibbonLayer(
  ctx: CanvasRenderingContext2D,
  points: TrailPoint[],
  now: number,
  intensity: number,
  layer: { width: number; alpha: number; phase: number; wobble: number; blur: number },
) {
  if (points.length < 2) return;

  const upper: Vec2[] = [];
  const lower: Vec2[] = [];
  const start = points[0];
  const end = points[points.length - 1];
  const waveTime = now * 0.0048 + layer.phase;

  for (let i = 0; i < points.length; i += 1) {
    const p = points[i];
    const normal = getNormal(points, i);
    const progress = i / Math.max(1, points.length - 1);
    const body = Math.sin(progress * Math.PI);
    const head = Math.pow(progress, 1.25);
    const tailFade = Math.pow(1 - progress, 0.4);
    const speedFactor = 0.7 + clamp(p.speed / 1.5, 0, 0.9);
    const width = (8 + body * 28 + head * 22) * layer.width * (0.55 + intensity * 0.95) * speedFactor * tailFade;
    const sway = Math.sin(progress * 9.5 + waveTime) * (6 + intensity * 11) * layer.wobble * (0.35 + body * 0.85);
    const skew = Math.cos(progress * 7.25 + waveTime * 0.9) * width * 0.12;

    upper.push({
      x: p.x + normal.x * (width + sway + skew),
      y: p.y + normal.y * (width + sway + skew),
    });
    lower.push({
      x: p.x - normal.x * (width * 0.6 - sway * 0.45 + skew * 0.35),
      y: p.y - normal.y * (width * 0.6 - sway * 0.45 + skew * 0.35),
    });
  }

  ctx.save();
  ctx.globalAlpha = layer.alpha;
  ctx.shadowColor = "rgba(255, 146, 220, 0.16)";
  ctx.shadowBlur = layer.blur * (0.85 + intensity * 0.65);
  ctx.fillStyle = gradientForRibbon(ctx, start, end);
  ctx.beginPath();
  ctx.moveTo(upper[0].x, upper[0].y);
  for (let i = 1; i < upper.length; i += 1) ctx.lineTo(upper[i].x, upper[i].y);
  for (let i = lower.length - 1; i >= 0; i -= 1) ctx.lineTo(lower[i].x, lower[i].y);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawFilaments(ctx: CanvasRenderingContext2D, points: TrailPoint[], now: number, intensity: number) {
  if (points.length < 3) return;
  const start = points[0];
  const end = points[points.length - 1];
  const offsets = [-0.42, -0.16, 0.18, 0.46];

  offsets.forEach((offset, filamentIndex) => {
    ctx.save();
    ctx.globalAlpha = 0.16 + intensity * 0.12;
    ctx.strokeStyle = strokeGradient(ctx, start, end);
    ctx.lineWidth = 1.25 + filamentIndex * 0.22 + intensity * 0.8;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = filamentIndex % 2 === 0 ? "rgba(110, 231, 255, 0.12)" : "rgba(255, 134, 205, 0.12)";
    ctx.shadowBlur = 8 + intensity * 7;
    ctx.beginPath();

    points.forEach((point, index) => {
      const progress = index / Math.max(1, points.length - 1);
      const normal = getNormal(points, index);
      const body = Math.sin(progress * Math.PI);
      const drift = Math.sin(progress * 10 + now * 0.006 + filamentIndex * 1.7) * (7 + intensity * 9) * body;
      const x = point.x + normal.x * drift * offset;
      const y = point.y + normal.y * drift * offset;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();
    ctx.restore();
  });
}

function drawHeadBloom(ctx: CanvasRenderingContext2D, point: TrailPoint | null, intensity: number, clickPulse: number) {
  if (!point) return;

  const radius = 26 + intensity * 32 + clickPulse * 34;
  const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, radius);
  gradient.addColorStop(0, `rgba(255,255,255,${0.16 + clickPulse * 0.18})`);
  gradient.addColorStop(0.22, `rgba(255,146,214,${0.12 + intensity * 0.12})`);
  gradient.addColorStop(0.54, `rgba(135,106,255,${0.08 + intensity * 0.08})`);
  gradient.addColorStop(0.82, `rgba(86,232,255,${0.05 + intensity * 0.06})`);
  gradient.addColorStop(1, "rgba(86,232,255,0)");

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function AnimatedCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointsRef = useRef<TrailPoint[]>([]);
  const lastMoveRef = useRef<number>(0);
  const pointerRef = useRef<Vec2 | null>(null);
  const lastPointRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const clickUntilRef = useRef<number>(0);
  const resizeRef = useRef({ width: 0, height: 0, dpr: 1 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!canUseFinePointer()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    setEnabled(true);

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      resizeRef.current = { width, height, dpr };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pushPoint = (x: number, y: number, time: number) => {
      const prev = lastPointRef.current;
      let speed = 0.18;

      if (prev) {
        const dt = Math.max(8, time - prev.t);
        const distance = Math.hypot(x - prev.x, y - prev.y);
        speed = clamp(distance / dt, 0.08, 2.35);
      }

      lastPointRef.current = { x, y, t: time };
      pointerRef.current = { x, y };
      lastMoveRef.current = time;
      pointsRef.current.push({ x, y, t: time, speed });
      if (pointsRef.current.length > 36) pointsRef.current.shift();
    };

    const onMove = (event: MouseEvent) => {
      pushPoint(event.clientX, event.clientY, performance.now());
    };

    const onDown = (event: MouseEvent) => {
      const now = performance.now();
      pushPoint(event.clientX, event.clientY, now);
      clickUntilRef.current = now + 260;
    };

    const onLeave = () => {
      pointsRef.current = [];
      lastPointRef.current = null;
      pointerRef.current = null;
    };

    const frame = (now: number) => {
      const { width, height } = resizeRef.current;
      ctx.clearRect(0, 0, width, height);

      const maxAge = 560;
      const minVisibleAge = 28;
      pointsRef.current = pointsRef.current.filter((point) => now - point.t < maxAge);
      const activePoints = pointsRef.current;
      const movingRecently = now - lastMoveRef.current < 110;
      const motionEnergy = activePoints.length
        ? clamp(
            activePoints.reduce((sum, point) => sum + point.speed, 0) / activePoints.length,
            0,
            1.9,
          )
        : 0;
      const clickPulse = clamp((clickUntilRef.current - now) / 260, 0, 1);
      const intensity = clamp(motionEnergy * 0.78 + clickPulse * 0.75, 0, 1.6);

      if ((movingRecently || clickPulse > 0.02) && activePoints.length >= 2) {
        const visiblePoints = activePoints.filter((point) => now - point.t > minVisibleAge / 4);
        const smooth = smoothPoints(visiblePoints.length >= 2 ? visiblePoints : activePoints);

        ctx.save();
        ctx.globalCompositeOperation = "screen";
        drawRibbonLayer(ctx, smooth, now, intensity, { width: 1.14, alpha: 0.12, phase: 0.2, wobble: 1.12, blur: 24 });
        drawRibbonLayer(ctx, smooth, now, intensity, { width: 0.86, alpha: 0.15, phase: 1.65, wobble: 0.78, blur: 16 });
        drawRibbonLayer(ctx, smooth, now, intensity, { width: 0.54, alpha: 0.17, phase: 2.8, wobble: 0.5, blur: 9 });
        drawFilaments(ctx, smooth, now, intensity);
        drawHeadBloom(ctx, smooth[smooth.length - 1] ?? null, intensity, clickPulse);
        ctx.restore();
      }

      rafRef.current = window.requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("blur", onLeave);
    document.addEventListener("mouseleave", onLeave);
    rafRef.current = window.requestAnimationFrame(frame);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("blur", onLeave);
      document.removeEventListener("mouseleave", onLeave);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998]"
      style={{ mixBlendMode: "screen", opacity: enabled ? 1 : 0 }}
    />
  );
}
