"use client";

import { useEffect, useRef } from "react";

type SymbolParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  text: string;
  life: number;
  maxLife: number;
};

type Star = {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
};

const SYMBOLS = [
  "0",
  "1",
  "{",
  "}",
  "<",
  ">",
  "/",
  "=",
  "(",
  ")",
  "[",
  "]",
  ";",
  "&",
  "*",
  "#",
  "@",
  "%",
  "!",
  "?",
  "+",
  "-",
];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let isPaused = false;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const starDensityDivisor = isCoarsePointer ? 18000 : 11000;
    const baseParticleCount = isCoarsePointer ? 16 : 26;
    const maxParticleCount = isCoarsePointer ? 18 : 32;

    const pointer = {
      x: 0,
      y: 0,
      active: false,
    };

    let stars: Star[] = [];
    let particles: SymbolParticle[] = [];

    const getFocusPoint = () => {
      const isMobile = window.innerWidth < 1024;
      return {
        x: isMobile ? window.innerWidth * 0.5 : window.innerWidth * 0.22,
        y: window.innerHeight * 0.5,
      };
    };

    let focus = getFocusPoint();

    const createParticle = (): SymbolParticle => {
      const angle = Math.random() * Math.PI * 2;
      const radius = randomBetween(80, 220);

      return {
        x: focus.x + Math.cos(angle) * radius,
        y: focus.y + Math.sin(angle) * radius,
        vx: randomBetween(-0.2, 0.2),
        vy: randomBetween(-0.2, 0.2),
        size: randomBetween(10, 22),
        opacity: randomBetween(0.35, 0.85),
        text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        life: 0,
        maxLife: randomBetween(220, 420),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      focus = getFocusPoint();

      stars = Array.from({ length: Math.floor((width * height) / starDensityDivisor) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: randomBetween(0.6, 1.8),
        opacity: randomBetween(0.2, 0.9),
        speed: randomBetween(0.002, 0.01),
      }));

      particles = Array.from({ length: baseParticleCount }, () => createParticle());
    };

    const onMove = (event: MouseEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const render = () => {
      if (isPaused) {
        raf = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, "rgba(10, 13, 15, 0.25)");
      bg.addColorStop(0.5, "rgba(10, 13, 15, 0.08)");
      bg.addColorStop(1, "rgba(10, 13, 15, 0.25)");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      for (const star of stars) {
        star.opacity += Math.sin(Date.now() * 0.001 * star.speed * 100) * 0.002;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.max(0.12, Math.min(1, star.opacity))})`;
        ctx.fill();
      }

      for (const particle of particles) {
        particle.x += particle.vx;
        particle.y += particle.vy;

        const dx = focus.x - particle.x;
        const dy = focus.y - particle.y;
        const dist = Math.hypot(dx, dy);

        if (dist > 180) {
          const angle = Math.atan2(dy, dx);
          particle.vx += Math.cos(angle) * 0.008;
          particle.vy += Math.sin(angle) * 0.008;
        }

        particle.vx *= 0.992;
        particle.vy *= 0.992;
        particle.life += 1;

        const fade = 1 - particle.life / particle.maxLife;
        const pulse = 0.45 + 0.2 * Math.sin(particle.life * 0.09);
        particle.opacity = Math.max(0.15, pulse * fade);

        if (particle.life >= particle.maxLife || particle.opacity <= 0.1) {
          Object.assign(particle, createParticle());
        }

        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.font = `bold ${particle.size}px monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const colors = [
          `rgba(34, 197, 94, ${particle.opacity})`,
          `rgba(59, 130, 246, ${particle.opacity})`,
          `rgba(168, 85, 247, ${particle.opacity})`,
          `rgba(236, 72, 153, ${particle.opacity})`,
        ];

        const color = colors[Math.floor((particle.life / 10) % colors.length)];
        ctx.fillStyle = color;
        ctx.shadowBlur = 16;
        ctx.shadowColor = color;
        ctx.fillText(particle.text, particle.x, particle.y);
        ctx.restore();
      }

      if (particles.length < maxParticleCount && Math.random() < 0.02) {
        particles.push(createParticle());
      }

      if (pointer.active) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
        glow.addColorStop(0, "rgba(34,211,238,0.12)");
        glow.addColorStop(0.35, "rgba(59,130,246,0.08)");
        glow.addColorStop(0.65, "rgba(168,85,247,0.05)");
        glow.addColorStop(1, "rgba(168,85,247,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 220, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;

      if (!isPaused && raf === 0) {
        raf = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div className="fluid-background pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div className="fluid-background-stars absolute inset-0 bg-[url('/stars.svg')] bg-cover bg-center opacity-20" />
      <div className="fluid-background-wash absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />
      <div className="noise-overlay absolute inset-0 opacity-30" />
      <canvas ref={canvasRef} className="fluid-background-canvas block h-screen w-screen opacity-90" />
    </div>
  );
}