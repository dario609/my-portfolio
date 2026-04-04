"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MagneticProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children: ReactNode;
  strength?: number;
}

export function Magnetic({ children, className, strength = 16, onMouseMove, onMouseLeave, style, ...props }: MagneticProps) {
  const elementRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const commit = () => {
    frameRef.current = null;
    if (!elementRef.current) return;
    const { x, y } = targetRef.current;
    elementRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const scheduleTransform = (x: number, y: number) => {
    targetRef.current = { x, y };
    if (frameRef.current === null) {
      frameRef.current = window.requestAnimationFrame(commit);
    }
  };

  return (
    <div
      ref={elementRef}
      className={cn(
        "transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        className,
      )}
      style={style}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const offsetX = event.clientX - rect.left - rect.width / 2;
        const offsetY = event.clientY - rect.top - rect.height / 2;
        scheduleTransform((offsetX / rect.width) * strength * 2, (offsetY / rect.height) * strength * 2);
        onMouseMove?.(event);
      }}
      onMouseLeave={(event) => {
        scheduleTransform(0, 0);
        onMouseLeave?.(event);
      }}
      {...props}
    >
      {children}
    </div>
  );
}
