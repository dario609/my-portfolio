"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
};

type SpherePoint = {
  x: number;
  y: number;
  z: number;
  label: string;
  originalX: number;
  originalY: number;
  originalZ: number;
};

type Orbiter = {
  angle: number;
  speed: number;
  radius: number;
  size: number;
  color: string;
};

type Meteor = {
  x: number;
  y: number;
  speed: number;
  length: number;
  opacity: number;
  size: number;
};

type BurstParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
  color: string;
};

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function createSpherePoints(radius: number, count: number): SpherePoint[] {
  const chars = "0123456789";
  const points: SpherePoint[] = [];

  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    points.push({
      x,
      y,
      z,
      label: chars[Math.floor(Math.random() * chars.length)],
      originalX: x,
      originalY: y,
      originalZ: z,
    });
  }

  return points;
}

export function SpaceHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let sphereRotation = 0;
    let lastBurstTime = 0;
    let isPaused = false;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let stars: Star[] = [];
    let spherePoints: SpherePoint[] = [];
    let orbiters: Orbiter[] = [];
    let meteors: Meteor[] = [];
    let burstParticles: BurstParticle[] = [];

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.floor((width * height) / (isCoarsePointer ? 12000 : 8000));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5 + 0.5,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
      }));

      const sphereRadius = 0.2 * Math.min(width, height);
      spherePoints = createSpherePoints(sphereRadius, isCoarsePointer ? 96 : 150);

      orbiters = [
        {
          angle: 0,
          speed: 0.008,
          radius: sphereRadius * 1.8,
          size: 3,
          color: "rgba(59, 130, 246, 0.8)",
        },
        {
          angle: Math.PI / 3,
          speed: 0.006,
          radius: sphereRadius * 2.2,
          size: 2.5,
          color: "rgba(34, 197, 94, 0.8)",
        },
        {
          angle: Math.PI / 2,
          speed: 0.007,
          radius: sphereRadius * 2.0,
          size: 2.8,
          color: "rgba(168, 85, 247, 0.8)",
        },
        {
          angle: Math.PI,
          speed: 0.005,
          radius: sphereRadius * 2.5,
          size: 2.2,
          color: "rgba(236, 72, 153, 0.8)",
        },
      ];

      meteors = Array.from({ length: isCoarsePointer ? 3 : 5 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        speed: Math.random() * 3 + 2.5,
        length: Math.random() * 120 + 80,
        opacity: Math.random() * 0.4 + 0.6,
        size: Math.random() * 4 + 3,
      }));

      burstParticles = [];
      lastBurstTime = Date.now();
    };

    const drawStars = () => {
      for (const star of stars) {
        star.twinklePhase += star.twinkleSpeed;
        star.opacity = 0.2 + 0.8 * Math.sin(star.twinklePhase);

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
        ctx.fill();
      }
    };

    const drawSphere = () => {
      const centerX = width * 0.75;
      const centerY = height * 0.5;
      const radius = 0.2 * Math.min(width, height);

      sphereRotation += 0.003;

      ctx.save();
      ctx.translate(centerX, centerY);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      gradient.addColorStop(0, "rgba(59,130,246,0.3)");
      gradient.addColorStop(0.5, "rgba(34,197,94,0.2)");
      gradient.addColorStop(1, "rgba(59,130,246,0.1)");

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.rotate(sphereRotation);

      ctx.font = "bold 11px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const cos = Math.cos(sphereRotation);
      const sin = Math.sin(sphereRotation);

      for (const point of spherePoints) {
        const x = point.originalX * cos - point.originalZ * sin;
        const y = point.originalY;
        const z = point.originalX * sin + point.originalZ * cos;

        if (z <= -(0.3 * radius)) continue;

        const perspective = 300 / (300 + z + radius);
        const distanceFromShell = Math.abs(Math.sqrt(x * x + y * y) - radius * 0.95);

        if (distanceFromShell < radius * 0.1) {
          const alpha = Math.max(0.4, Math.min(1, 1.2 * ((z + radius) / (2 * radius))));
          ctx.fillStyle = `rgba(34,197,94,${alpha})`;
          ctx.fillText(point.label, x * perspective, y * perspective);
        }
      }

      ctx.restore();

      for (const orbiter of orbiters) {
        orbiter.angle += orbiter.speed;

        const x = centerX + Math.cos(orbiter.angle) * orbiter.radius;
        const y = centerY + Math.sin(orbiter.angle) * orbiter.radius * 0.6;

        ctx.beginPath();
        ctx.arc(x, y, orbiter.size, 0, Math.PI * 2);
        ctx.fillStyle = orbiter.color;
        ctx.fill();

        ctx.strokeStyle = orbiter.color;
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.ellipse(centerX, centerY, orbiter.radius, orbiter.radius * 0.6, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    };

    const drawMeteors = () => {
      for (const meteor of meteors) {
        meteor.y += meteor.speed;
        meteor.x += (Math.random() - 0.5) * 0.8;

        if (meteor.y > height) {
          meteor.y = -50;
          meteor.x = Math.random() * width;
        }

        const angle = Math.atan2(meteor.speed, 0);
        const endX = meteor.x - Math.cos(angle) * meteor.length;
        const endY = meteor.y - Math.sin(angle) * meteor.length;

        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, endX, endY);
        gradient.addColorStop(0, `rgba(255,255,255,${meteor.opacity})`);
        gradient.addColorStop(0.2, `rgba(200,220,255,${meteor.opacity * 0.9})`);
        gradient.addColorStop(0.5, `rgba(59,130,246,${meteor.opacity * 0.8})`);
        gradient.addColorStop(0.8, `rgba(100,150,255,${meteor.opacity * 0.4})`);
        gradient.addColorStop(1, "rgba(255,255,255,0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = meteor.size;
        ctx.lineCap = "round";
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgba(255,255,255,${meteor.opacity * 0.8})`;

        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        ctx.shadowBlur = 0;

        const glow = ctx.createRadialGradient(meteor.x, meteor.y, 0, meteor.x, meteor.y, meteor.size * 1.5);
        glow.addColorStop(0, `rgba(255,255,255,${meteor.opacity})`);
        glow.addColorStop(0.5, `rgba(200,220,255,${meteor.opacity * 0.8})`);
        glow.addColorStop(1, `rgba(59,130,246,${meteor.opacity * 0.3})`);

        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, meteor.size * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, meteor.size * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${meteor.opacity})`;
        ctx.fill();
      }

      if (Math.random() < 0.015 && meteors.length < 10) {
        meteors.push({
          x: Math.random() * width,
          y: -50,
          speed: Math.random() * 3 + 2.5,
          length: Math.random() * 120 + 80,
          opacity: Math.random() * 0.4 + 0.6,
          size: Math.random() * 4 + 3,
        });
      }
    };

    const spawnBurst = () => {
      const burstX = width * 0.85 + Math.random() * width * 0.1;
      const burstY = height * 0.85 + Math.random() * height * 0.1;

      const colors = [
        "rgba(255, 100, 100, 1)",
        "rgba(255, 200, 100, 1)",
        "rgba(255, 255, 150, 1)",
        "rgba(200, 200, 255, 1)",
        "rgba(150, 255, 255, 1)",
        "rgba(255, 150, 200, 1)",
      ];

      const flare = ctx.createRadialGradient(burstX, burstY, 0, burstX, burstY, 50);
      flare.addColorStop(0, "rgba(255,255,255,0.8)");
      flare.addColorStop(0.3, "rgba(255,200,100,0.6)");
      flare.addColorStop(1, "rgba(255,100,100,0)");

      ctx.beginPath();
      ctx.arc(burstX, burstY, 50, 0, Math.PI * 2);
      ctx.fillStyle = flare;
      ctx.fill();

      for (let i = 0; i < (isCoarsePointer ? 24 : 40); i++) {
        const angle = (Math.PI * 2 * i) / 40 + (Math.random() - 0.5) * 0.8;
        const velocity = Math.random() * 5 + 3;

        burstParticles.push({
          x: burstX,
          y: burstY,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - Math.random() * 2,
          size: Math.random() * 4 + 2,
          opacity: 1,
          life: 0,
          maxLife: Math.random() * 50 + 40,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }

      lastBurstTime = Date.now();
    };

    const drawBurstParticles = () => {
      const now = Date.now();

      if (now - lastBurstTime > 4000 && Math.random() < 0.25) {
        spawnBurst();
      }

      for (const particle of burstParticles) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.1;
        particle.vx *= 0.98;
        particle.vy *= 0.98;
        particle.life += 1;

        const lifeRatio = particle.life / particle.maxLife;
        particle.opacity = 1 - lifeRatio;

        if (particle.life >= particle.maxLife || particle.opacity <= 0) continue;

        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size
        );

        gradient.addColorStop(0, particle.color.replace("1)", `${particle.opacity})`));
        gradient.addColorStop(0.5, particle.color.replace("1)", `${particle.opacity * 0.5})`));
        gradient.addColorStop(1, particle.color.replace("1)", "0)"));

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${particle.opacity * 0.8})`;
        ctx.fill();
      }

      burstParticles = burstParticles.filter(
        (particle) => particle.life < particle.maxLife && particle.opacity > 0
      );
    };

    const render = () => {
      if (isPaused) {
        animationId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      drawStars();
      drawSphere();
      drawMeteors();
      drawBurstParticles();

      animationId = window.requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      isPaused = document.hidden;

      if (!isPaused && animationId === 0) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    setup();
    window.addEventListener("resize", setup);
    document.addEventListener("visibilitychange", onVisibilityChange);
    render();

    return () => {
      window.removeEventListener("resize", setup);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="space-hero-canvas pointer-events-none absolute inset-0 h-full w-full"
        style={{ zIndex: 0 }}
      />
    </>
  );
}