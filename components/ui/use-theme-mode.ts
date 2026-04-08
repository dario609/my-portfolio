"use client";

import { useEffect, useState } from "react";

export type ThemeMode = "dark" | "light";

function readTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function useThemeMode(): ThemeMode {
  const [theme, setTheme] = useState<ThemeMode>(readTheme);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(readTheme());

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return theme;
}
