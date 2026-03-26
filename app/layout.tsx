import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Rico | Dev",
  description: "Closer UI and animation clone rebuilt as a Next.js fullstack-ready portfolio frontend.",
  icons: {
    icon: "/assets/logo-sm.png" // <- Add your favicon here
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${poppins.variable} bg-[var(--bgColor)] text-[var(--textColor)] antialiased`}>
        {children}
      </body>
    </html>
  );
}