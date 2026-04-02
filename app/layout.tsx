import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rico | Dev",
  description: "Closer UI and animation clone rebuilt as a Next.js fullstack-ready portfolio frontend.",
  icons: {
    icon: "/assets/logo-sm.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="bg-[var(--bgColor)] text-[var(--textColor)] antialiased">
        <Script id="portfolio-theme-init" strategy="beforeInteractive">{`
          (function () {
            try {
              var saved = localStorage.getItem("portfolio-theme");
              var theme = saved === "light" || saved === "dark"
                ? saved
                : (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
              document.documentElement.dataset.theme = theme;
            } catch (error) {
              document.documentElement.dataset.theme = "dark";
            }
          })();
        `}</Script>
        {children}
      </body>
    </html>
  );
}
