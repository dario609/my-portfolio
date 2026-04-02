"use client";

import dynamic from "next/dynamic";

const AnimatedCursor = dynamic(
  () => import("@/components/ui/animated-cursor").then((module) => module.AnimatedCursor),
  { ssr: false },
);

const FluidBackground = dynamic(
  () => import("@/components/ui/fluid-background").then((module) => module.FluidBackground),
  { ssr: false },
);

const ScrollToTopButton = dynamic(
  () => import("@/components/ui/scroll-to-top-button").then((module) => module.ScrollToTopButton),
  { ssr: false },
);

const SpaceHeroCanvas = dynamic(
  () => import("@/components/ui/space-hero-canvas").then((module) => module.SpaceHeroCanvas),
  { ssr: false },
);

export function ClientBackgroundEffects() {
  return (
    <>
      <FluidBackground />
      <AnimatedCursor />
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
