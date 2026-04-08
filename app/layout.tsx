import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  applicationName: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  openGraph: {
    type: "website",
    url: siteConfig.siteUrl,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.image,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} portfolio preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.image],
  },
  robots:
    siteConfig.siteUrl === "https://example.com"
      ? { index: false, follow: false }
      : { index: true, follow: true },
  icons: {
    icon: "/assets/logo-sm.png",
    shortcut: "/assets/logo-sm.png",
    apple: "/assets/logo-sm.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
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

              var savedAnimation = localStorage.getItem("portfolio-animation-enabled");
              var animationsEnabled = savedAnimation === "false"
                ? false
                : savedAnimation === "true"
                  ? true
                  : !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
              document.documentElement.dataset.animationEffects = animationsEnabled ? "on" : "off";
            } catch (error) {
              document.documentElement.dataset.theme = "dark";
              document.documentElement.dataset.animationEffects = "on";
            }
          })();
        `}</Script>
        {children}
      </body>
    </html>
  );
}
