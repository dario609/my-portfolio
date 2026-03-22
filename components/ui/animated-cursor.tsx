"use client";

import { useEffect, useRef, useState } from "react";

function canUseFinePointer() {
  return typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

type Point = { x: number; y: number };

const INITIAL_POINT: Point = { x: -120, y: -120 };

export function AnimatedCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const trailRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const target = useRef<Point>({ ...INITIAL_POINT });
  const dot = useRef<Point>({ ...INITIAL_POINT });
  const ring = useRef<Point>({ ...INITIAL_POINT });
  const glow = useRef<Point>({ ...INITIAL_POINT });
  const trail = useRef<Point>({ ...INITIAL_POINT });
  const velocity = useRef({ x: 0, y: 0, magnitude: 0 });

  const interactiveRef = useRef(false);
  const pressedRef = useRef(false);
  const visibleRef = useRef(false);

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!canUseFinePointer()) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const setVisible = (value: boolean) => {
      visibleRef.current = value;
      document.documentElement.classList.toggle("cursor-visible", value);
    };

    const updateInteractiveState = (node: EventTarget | null) => {
      interactiveRef.current =
        node instanceof Element &&
        Boolean(
          node.closest(
            "a, button, input, textarea, select, summary, label, [role='button'], [data-cursor='interactive']",
          ),
        );
    };

    const move = (event: MouseEvent) => {
      setVisible(true);
      updateInteractiveState(event.target);
      velocity.current.x = event.clientX - target.current.x;
      velocity.current.y = event.clientY - target.current.y;
      velocity.current.magnitude = Math.min(
        Math.hypot(velocity.current.x, velocity.current.y),
        42,
      );
      target.current.x = event.clientX;
      target.current.y = event.clientY;
    };

    const hover = (event: MouseEvent) => {
      updateInteractiveState(event.target);
    };

    const onDown = () => {
      pressedRef.current = true;
    };

    const onUp = () => {
      pressedRef.current = false;
    };

    const hideCursor = () => {
      setVisible(false);
      interactiveRef.current = false;
      pressedRef.current = false;
    };

    const frame = () => {
      dot.current.x += (target.current.x - dot.current.x) * 0.42;
      dot.current.y += (target.current.y - dot.current.y) * 0.42;

      ring.current.x += (target.current.x - ring.current.x) * 0.2;
      ring.current.y += (target.current.y - ring.current.y) * 0.2;

      glow.current.x += (target.current.x - glow.current.x) * 0.115;
      glow.current.y += (target.current.y - glow.current.y) * 0.115;

      trail.current.x += (target.current.x - trail.current.x) * 0.08;
      trail.current.y += (target.current.y - trail.current.y) * 0.08;

      const isVisible = visibleRef.current;
      const isInteractive = interactiveRef.current;
      const isPressed = pressedRef.current;
      const stretch = 1 + velocity.current.magnitude / 32;
      const rotate = Math.atan2(velocity.current.y, velocity.current.x) * (180 / Math.PI);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.current.x}px, ${dot.current.y}px, 0) scale(${isPressed ? 0.72 : isInteractive ? 1.18 : 1})`;
        dotRef.current.style.opacity = isVisible ? "1" : "0";
      }

      if (ringRef.current) {
        const ringScale = isPressed ? 0.84 : isInteractive ? 2.25 : 1;
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) rotate(${rotate}deg) scaleX(${stretch}) scaleY(${ringScale})`;
        ringRef.current.style.opacity = isVisible ? "1" : "0";
      }

      if (glowRef.current) {
        const glowScale = isPressed ? 1.45 : isInteractive ? 2.5 : 1.85;
        glowRef.current.style.transform = `translate3d(${glow.current.x}px, ${glow.current.y}px, 0) scale(${glowScale})`;
        glowRef.current.style.opacity = isVisible ? (isInteractive ? "0.88" : "0.72") : "0";
      }

      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trail.current.x}px, ${trail.current.y}px, 0) rotate(${rotate}deg) scaleX(${1.6 + velocity.current.magnitude / 18}) scaleY(${isInteractive ? 1.2 : 0.9})`;
        trailRef.current.style.opacity = isVisible ? `${Math.min(0.72, velocity.current.magnitude / 24)}` : "0";
      }

      velocity.current.x *= 0.82;
      velocity.current.y *= 0.82;
      velocity.current.magnitude *= 0.86;

      rafRef.current = window.requestAnimationFrame(frame);
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", hover, { passive: true });
    window.addEventListener("mouseout", hover, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.addEventListener("mouseleave", hideCursor);

    rafRef.current = window.requestAnimationFrame(frame);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor", "cursor-visible");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", hover);
      window.removeEventListener("mouseout", hover);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={glowRef} className="custom-cursor-glow" aria-hidden="true" />
      <div ref={trailRef} className="custom-cursor-trail" aria-hidden="true" />
      <div ref={ringRef} className="custom-cursor-ring" aria-hidden="true" />
      <div ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
