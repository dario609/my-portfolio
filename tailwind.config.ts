import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        surface: "rgba(255,255,255,0.06)",
        line: "rgba(255,255,255,0.12)",
        cyanGlow: "#22d3ee",
        pinkGlow: "#f472b6",
        purpleGlow: "#a855f7"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(34,211,238,0.15), 0 24px 80px rgba(15,23,42,0.45)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
