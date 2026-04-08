"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useAnimationEffectsEnabled } from "@/components/ui/use-animation-effects";

const AnimatedCursor = dynamic(
  () => import("@/components/ui/animated-cursor").then((module) => module.AnimatedCursor),
  { ssr: false, loading: () => null },
);

const FluidBackground = dynamic(
  () => import("@/components/ui/fluid-background").then((module) => module.FluidBackground),
  { ssr: false, loading: () => null },
);

const ScrollToTopButton = dynamic(
  () => import("@/components/ui/scroll-to-top-button").then((module) => module.ScrollToTopButton),
  { ssr: false, loading: () => null },
);

const SpaceHeroCanvas = dynamic(
  () => import("@/components/ui/space-hero-canvas").then((module) => module.SpaceHeroCanvas),
  { ssr: false, loading: () => null },
);

const CURSOR_STORAGE_KEY = "portfolio-cursor-enabled";
const CURSOR_TOGGLE_EVENT = "portfolio:cursor-toggle";

function useDesktopCursorEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");

    const getStoredPreference = () => {
      try {
        return localStorage.getItem(CURSOR_STORAGE_KEY) !== "false";
      } catch {
        return true;
      }
    };

    const update = () => setEnabled(mediaQuery.matches && getStoredPreference());
    const handleCursorToggle = () => update();

    update();
    mediaQuery.addEventListener("change", update);
    window.addEventListener(CURSOR_TOGGLE_EVENT, handleCursorToggle as EventListener);
    window.addEventListener("storage", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
      window.removeEventListener(CURSOR_TOGGLE_EVENT, handleCursorToggle as EventListener);
      window.removeEventListener("storage", update);
    };
  }, []);

  return enabled;
}

export function ClientBackgroundEffects() {
  const animationsEnabled = useAnimationEffectsEnabled();
  const shouldRenderCursor = useDesktopCursorEffects() && animationsEnabled;

  return (
    <>
      {animationsEnabled ? <FluidBackground /> : null}
      {shouldRenderCursor ? <AnimatedCursor /> : null}
    </>
  );
}

export function ClientForegroundEffects() {
  const animationsEnabled = useAnimationEffectsEnabled();

  return (
    <>
      <ScrollToTopButton />
      {animationsEnabled ? <SpaceHeroCanvas /> : null}
    </>
  );
}
