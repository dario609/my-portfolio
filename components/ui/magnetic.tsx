"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";
import { useAnimationEffectsEnabled } from "@/components/ui/use-animation-effects";

interface MagneticProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  strength?: number;
}

export function Magnetic({ children, className, strength = 16, ...props }: MagneticProps) {
  const animationsEnabled = useAnimationEffectsEnabled();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.25 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.25 });

  if (!animationsEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const offsetX = event.clientX - rect.left - rect.width / 2;
        const offsetY = event.clientY - rect.top - rect.height / 2;
        x.set((offsetX / rect.width) * strength * 2);
        y.set((offsetY / rect.height) * strength * 2);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
