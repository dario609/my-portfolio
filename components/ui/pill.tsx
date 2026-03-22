import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PillProps {
  children: ReactNode;
  active?: boolean;
  className?: string;
}

export function Pill({ children, active = false, className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium transition",
        active
          ? "border-cyan-300/50 bg-cyan-400/15 text-cyan-200"
          : "border-white/10 bg-white/5 text-slate-300",
        className
      )}
    >
      {children}
    </span>
  );
}
