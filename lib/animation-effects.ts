export const ANIMATION_STORAGE_KEY = "portfolio-animation-enabled";
export const ANIMATION_TOGGLE_EVENT = "portfolio:animation-toggle";

function getSystemAnimationPreference() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return true;
  }

  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function getAnimationEffectsPreference() {
  if (typeof window === "undefined") {
    return true;
  }

  try {
    const stored = localStorage.getItem(ANIMATION_STORAGE_KEY);
    if (stored === "false") return false;
    if (stored === "true") return true;
  } catch {}

  return getSystemAnimationPreference();
}

export function applyAnimationEffectsPreference(enabled: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.dataset.animationEffects = enabled ? "on" : "off";
  }

  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(ANIMATION_STORAGE_KEY, enabled ? "true" : "false");
    } catch {}

    window.dispatchEvent(new CustomEvent(ANIMATION_TOGGLE_EVENT, { detail: { enabled } }));
  }
}
