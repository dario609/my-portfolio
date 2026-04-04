"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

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

function useDesktopCursorEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return enabled;
}

export function ClientBackgroundEffects() {
  const shouldRenderCursor = useDesktopCursorEffects();

  return (
    <>
      <FluidBackground />
      {shouldRenderCursor ? <AnimatedCursor /> : null}
    </>
  );
}

export function ClientForegroundEffects() {
  return (
    <>
      <ScrollToTopButton />
      <SpaceHeroCanvas />
    </>
  );
}
