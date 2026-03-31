"use client";

import { motion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#skills", label: "SKILLS" }
];

export function SiteHeader() {
  return (
    <motion.header
      initial={{ opacity: 1, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="app_nav fixed left-0 right-0 top-0 z-[5000] flex w-full items-center justify-between bg-transparent px-4 py-4 backdrop-blur-sm sm:px-8"
    >
      <a href="#hero" data-cursor="interactive" className="site-brand text-2xl font-bold text-cyan-400 drop-shadow-[0_0_14px_rgba(34,211,238,0.25)] sm:text-3xl">
        Portfolio.
      </a>

      <div className="relative flex flex-row items-center justify-start gap-3 sm:gap-4 md:gap-6">
        <nav className="relative flex flex-row items-center justify-start gap-4 sm:gap-6 md:gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor="interactive"
              className="site-nav-link relative text-sm font-semibold uppercase text-white transition-colors duration-300 hover:text-cyan-400 sm:text-base"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </motion.header>
  );
}
