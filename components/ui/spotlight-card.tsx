"use client";

import type { MouseEvent, ReactNode } from "react";
import { useCallback } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const handleMove = useCallback((event: MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    const rotateX = ((y / bounds.height) - 0.5) * -10;
    const rotateY = ((x / bounds.width) - 0.5) * 12;

    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    event.currentTarget.style.setProperty("--rotate-x", `${rotateX}deg`);
    event.currentTarget.style.setProperty("--rotate-y", `${rotateY}deg`);
  }, []);

  const reset = useCallback((event: MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  }, []);

  return (
    <div onMouseMove={handleMove} onMouseLeave={reset} className={`spotlight-card ${className}`} data-cursor="interactive">
      {children}
    </div>
  );
}
