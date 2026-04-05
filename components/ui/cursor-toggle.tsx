"use client";

import { MousePointer2, PointerOff } from "lucide-react";
import { useEffect, useState } from "react";

const CURSOR_STORAGE_KEY = "portfolio-cursor-enabled";
const CURSOR_TOGGLE_EVENT = "portfolio:cursor-toggle";

function applyCursorPreference(enabled: boolean) {
  document.documentElement.dataset.cursorEffects = enabled ? "on" : "off";

  try {
    localStorage.setItem(CURSOR_STORAGE_KEY, enabled ? "true" : "false");
  } catch {}

  window.dispatchEvent(new CustomEvent(CURSOR_TOGGLE_EVENT, { detail: { enabled } }));
}

export function CursorToggle({ compact = false }: { compact?: boolean }) {
  const [enabled, setEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let initial = true;

    try {
      const stored = localStorage.getItem(CURSOR_STORAGE_KEY);
      if (stored === "false") initial = false;
      if (stored === "true") initial = true;
    } catch {}

    document.documentElement.dataset.cursorEffects = initial ? "on" : "off";
    setEnabled(initial);
    setMounted(true);
  }, []);

  const nextEnabled = !enabled;

  const handleToggle = () => {
    setEnabled(nextEnabled);
    applyCursorPreference(nextEnabled);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={enabled}
      aria-label={mounted ? `Turn cursor effect ${nextEnabled ? "on" : "off"}` : "Toggle cursor effect"}
      title={mounted ? `Turn cursor effect ${nextEnabled ? "on" : "off"}` : "Toggle cursor effect"}
      className={`cursor-toggle group inline-flex items-center rounded-[12px] border border-white/12 bg-white/5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/10 ${compact ? "h-11 w-11 justify-center px-0" : "h-11 gap-2 px-3"}`}
      data-cursor="interactive"
    >
      <span className={`relative flex h-7 w-7 items-center justify-center rounded-[10px] transition duration-300 ${enabled ? "bg-cyan-400/10 text-cyan-100" : "bg-white/8 text-white/72 group-hover:bg-white/10 group-hover:text-white/90"}`}>
        {enabled ? <MousePointer2 className="h-4 w-4" /> : <PointerOff className="h-4 w-4" />}
      </span>
      {!compact ? (
        <>
          <span className="hidden sm:inline">Cursor {enabled ? "On" : "Off"}</span>
          <span className="sm:hidden">Cursor</span>
        </>
      ) : null}
    </button>
  );
}
