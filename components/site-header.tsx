"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#about", label: "ABOUT" },
  { href: "#projects", label: "PROJECTS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#contact", label: "CONTACT" },
];

export function SiteHeader() {
  const [isHydrated, setIsHydrated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const closeMenu = () => setIsMobileMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    window.addEventListener("resize", closeMenu);

    return () => {
      window.removeEventListener("hashchange", closeMenu);
      window.removeEventListener("resize", closeMenu);
    };
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={cn(
        "app_nav fixed left-0 right-0 top-0 z-[5000] bg-transparent px-3 py-3 backdrop-blur-md transition-[opacity,transform] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] sm:px-5 lg:px-8",
        isHydrated ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3">
        <a
          href="#hero"
          data-cursor="interactive"
          onClick={closeMenu}
          className="site-brand shrink-0 text-[1.75rem] font-bold text-cyan-400 drop-shadow-[0_0_14px_rgba(34,211,238,0.25)] sm:text-[2rem]"
        >
          Portfolio.
        </a>

        <div className="hidden items-center gap-4 md:flex lg:gap-6">
          <nav aria-label="Primary" className="relative flex items-center gap-4 lg:gap-7">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="interactive"
                className="site-nav-link relative text-sm font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-300 hover:text-cyan-400 lg:text-[0.95rem]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle compact />
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-site-navigation"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/12 bg-white/5 text-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] backdrop-blur-xl transition duration-300 hover:border-white/20 hover:bg-white/10"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto mt-3 w-full max-w-[1440px] overflow-hidden transition-[max-height,opacity,transform] duration-300 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] md:hidden",
          isMobileMenuOpen
            ? "max-h-[24rem] translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 opacity-0",
        )}
      >
        <div className="overflow-hidden rounded-[20px] border border-white/12 bg-[linear-gradient(180deg,rgba(9,15,28,0.96),rgba(5,10,21,0.98))] p-3 shadow-[0_20px_70px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
          <nav id="mobile-site-navigation" aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="interactive"
                onClick={closeMenu}
                className="site-nav-link rounded-[14px] px-4 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-white transition duration-300 hover:bg-white/8 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
