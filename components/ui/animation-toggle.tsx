"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import {
  applyAnimationEffectsPreference,
  getAnimationEffectsPreference,
} from "@/lib/animation-effects";

export function AnimationToggle({ compact = false }: { compact?: boolean }) {
  const [enabled, setEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const initial = getAnimationEffectsPreference();
    document.documentElement.dataset.animationEffects = initial ? "on" : "off";
    setEnabled(initial);
    setMounted(true);
  }, []);

  const nextEnabled = !enabled;

  const handleToggle = () => {
    setEnabled(nextEnabled);
    applyAnimationEffectsPreference(nextEnabled);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={mounted ? `Turn animations ${nextEnabled ? "on" : "off"}` : "Toggle animations"}
      title={mounted ? `Turn animations ${nextEnabled ? "on" : "off"}` : "Toggle animations"}
      className={`animation-toggle group inline-flex items-center rounded-[12px] border border-white/12 bg-white/5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/10 ${compact ? "h-11 w-11 justify-center px-0" : "h-11 gap-2 px-3"}`}
      data-cursor="interactive"
    >
      <span className={`relative flex h-7 w-7 items-center justify-center rounded-[10px] transition duration-300 ${enabled ? "bg-cyan-400/10 text-cyan-100" : "bg-white/8 text-white/72 group-hover:bg-white/10 group-hover:text-white/90"}`}>
        {enabled ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
      </span>
      {!compact ? (
        <>
          <span className="hidden sm:inline">Animations {enabled ? "On" : "Off"}</span>
          <span className="sm:hidden">Motion</span>
        </>
      ) : null}
    </button>
  );
}
