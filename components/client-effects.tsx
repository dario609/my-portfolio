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

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia(query);
    const update = () => setMatches(mediaQuery.matches);

    update();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", update);
      return () => mediaQuery.removeEventListener("change", update);
    }

    mediaQuery.addListener(update);
    return () => mediaQuery.removeListener(update);
  }, [query]);

  return matches;
}

function useIdleMount(delay = 0) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let timeoutId: number | null = null;
    let idleId: number | null = null;

    const commit = () => {
      if (!cancelled) {
        setReady(true);
      }
    };

    const schedule = () => {
      const requestIdle = window.requestIdleCallback as
        | ((callback: IdleRequestCallback) => number)
        | undefined;

      if (typeof requestIdle === "function") {
        idleId = requestIdle(() => commit());
      } else {
        timeoutId = window.setTimeout(commit, 1);
      }
    };

    if (delay > 0) {
      timeoutId = window.setTimeout(schedule, delay);
    } else {
      schedule();
    }

    return () => {
      cancelled = true;

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }

      const cancelIdle = window.cancelIdleCallback as ((handle: number) => void) | undefined;
      if (idleId !== null && typeof cancelIdle === "function") {
        cancelIdle(idleId);
      }
    };
  }, [delay]);

  return ready;
}

export function ClientBackgroundEffects() {
  const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const isTabletUp = useMediaQuery("(min-width: 768px)");
  const isDesktopFinePointer = useMediaQuery(
    "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
  );
  const idleReady = useIdleMount(160);

  const showFluidBackground = idleReady && allowMotion && isTabletUp;
  const showAnimatedCursor = idleReady && allowMotion && isDesktopFinePointer;

  return (
    <>
      {showFluidBackground ? <FluidBackground /> : null}
      {showAnimatedCursor ? <AnimatedCursor /> : null}
    </>
  );
}

export function ClientForegroundEffects() {
  const allowMotion = useMediaQuery("(prefers-reduced-motion: no-preference)");
  const isDesktopUp = useMediaQuery("(min-width: 1024px)");
  const idleReady = useIdleMount(260);

  return (
    <>
      <ScrollToTopButton />
      {idleReady && allowMotion && isDesktopUp ? <SpaceHeroCanvas /> : null}
    </>
  );
}
