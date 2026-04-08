"use client";

import { useEffect, useState } from "react";
import {
  ANIMATION_TOGGLE_EVENT,
  getAnimationEffectsPreference,
} from "@/lib/animation-effects";

export function useAnimationEffectsEnabled() {
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const nextEnabled = getAnimationEffectsPreference();
      document.documentElement.dataset.animationEffects = nextEnabled ? "on" : "off";
      setEnabled(nextEnabled);
    };

    update();
    mediaQuery.addEventListener("change", update);
    window.addEventListener(ANIMATION_TOGGLE_EVENT, update as EventListener);
    window.addEventListener("storage", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
      window.removeEventListener(ANIMATION_TOGGLE_EVENT, update as EventListener);
      window.removeEventListener("storage", update);
    };
  }, []);

  return enabled;
}
