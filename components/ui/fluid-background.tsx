"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
};

type Orb = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  hue: number;
  alpha: number;
};

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    const pointer = {
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      active: false
    };

    const particles: Particle[] = Array.from({ length: 90 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00075,
      vy: (Math.random() - 0.5) * 0.00075,
      size: 0.8 + Math.random() * 1.6,
      opacity: 0.2 + Math.random() * 0.4
    }));

    const orbs: Orb[] = Array.from({ length: 8 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      r: 160 + Math.random() * 140,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      hue: index % 3 === 0 ? 190 : index % 3 === 1 ? 275 : 325,
      alpha: 0.04 + Math.random() * 0.04
    }));

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const move = (event: MouseEvent | TouchEvent) => {
      const point = "touches" in event ? event.touches[0] : event;
      if (!point) return;
      pointer.tx = point.clientX / Math.max(window.innerWidth, 1);
      pointer.ty = point.clientY / Math.max(window.innerHeight, 1);
      pointer.active = true;
    };

    const stop = () => {
      pointer.active = false;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.globalCompositeOperation = "source-over";
      const baseGradient = ctx.createLinearGradient(0, 0, width, height);
      baseGradient.addColorStop(0, "rgba(10, 13, 15, 0.06)");
      baseGradient.addColorStop(0.5, "rgba(10, 13, 15, 0.0)");
      baseGradient.addColorStop(1, "rgba(10, 13, 15, 0.06)");
      ctx.fillStyle = baseGradient;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";
      for (const orb of orbs) {
        orb.x += orb.vx + (pointer.x - 0.5) * 0.00005;
        orb.y += orb.vy + (pointer.y - 0.5) * 0.00005;
        if (orb.x < -0.15) orb.x = 1.15;
        if (orb.x > 1.15) orb.x = -0.15;
        if (orb.y < -0.15) orb.y = 1.15;
        if (orb.y > 1.15) orb.y = -0.15;

        const x = orb.x * width;
        const y = orb.y * height;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, orb.r);
        gradient.addColorStop(0, `hsla(${orb.hue} 92% 60% / ${orb.alpha})`);
        gradient.addColorStop(0.35, `hsla(${orb.hue} 90% 55% / ${orb.alpha * 0.35})`);
        gradient.addColorStop(1, `hsla(${orb.hue} 90% 55% / 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, orb.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      const points = particles.map((particle) => {
        particle.x += particle.vx + (pointer.x - 0.5) * 0.00022;
        particle.y += particle.vy + (pointer.y - 0.5) * 0.00018;

        if (particle.x < -0.05) particle.x = 1.05;
        if (particle.x > 1.05) particle.x = -0.05;
        if (particle.y < -0.05) particle.y = 1.05;
        if (particle.y > 1.05) particle.y = -0.05;

        const px = particle.x * width;
        const py = particle.y * height;

        ctx.fillStyle = `rgba(226, 232, 240, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(px, py, particle.size, 0, Math.PI * 2);
        ctx.fill();

        return { x: px, y: py, opacity: particle.opacity };
      });

      const maxDistance = 120;
      for (let i = 0; i < points.length; i += 1) {
        for (let j = i + 1; j < points.length; j += 1) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > maxDistance) continue;
          const alpha = (1 - dist / maxDistance) * 0.14;
          ctx.strokeStyle = `rgba(125, 211, 252, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }

      if (pointer.active) {
        const px = pointer.x * width;
        const py = pointer.y * height;
        const cursorGlow = ctx.createRadialGradient(px, py, 0, px, py, 180);
        cursorGlow.addColorStop(0, "rgba(34, 211, 238, 0.12)");
        cursorGlow.addColorStop(0.5, "rgba(168, 85, 247, 0.06)");
        cursorGlow.addColorStop(1, "rgba(168, 85, 247, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.beginPath();
        ctx.arc(px, py, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = window.requestAnimationFrame(render);
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("mouseleave", stop);
    window.addEventListener("touchend", stop);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("mouseleave", stop);
      window.removeEventListener("touchend", stop);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.08),transparent_30%)]" />
      <div className="noise-overlay absolute inset-0 opacity-40" />
      <canvas ref={canvasRef} id="fluid" className="block h-screen w-screen opacity-90" />
    </div>
  );
}
