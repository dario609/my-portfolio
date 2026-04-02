"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type ThemeMode = "dark" | "light";

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch {}
}

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const current = (document.documentElement.dataset.theme as ThemeMode | undefined) || "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  const nextTheme: ThemeMode = theme === "dark" ? "light" : "dark";

  const handleToggle = () => {
    const value = nextTheme;
    setTheme(value);
    applyTheme(value);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={mounted ? `Switch to ${nextTheme} mode` : "Toggle color mode"}
      title={mounted ? `Switch to ${nextTheme} mode` : "Toggle color mode"}
      className={`theme-toggle group inline-flex items-center rounded-[12px] border border-white/12 bg-white/5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/10 ${compact ? "h-11 w-11 justify-center px-0" : "h-11 gap-2 px-3"}`}
      data-cursor="interactive"
    >
      <span className="theme-toggle-icon relative flex h-7 w-7 items-center justify-center rounded-[10px] bg-white/8 text-cyan-200/90 transition duration-300 group-hover:bg-cyan-400/10 group-hover:text-cyan-100">
        {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </span>
      {!compact ? (
        <>
          <span className="hidden sm:inline">{theme === "dark" ? "Light" : "Dark"} mode</span>
          <span className="sm:hidden">{theme === "dark" ? "Light" : "Dark"}</span>
        </>
      ) : null}
    </button>
  );
}
