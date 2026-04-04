import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { SiteContent } from "@/types/portfolio";

interface HeroSectionProps {
  content: SiteContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] w-full scroll-mt-24 flex-col items-center justify-center overflow-hidden bg-[var(--bgColor)]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-pink-900/20" />
      <div className="hero-grid absolute inset-0 opacity-40" />

      <div className="constrained-width relative z-20 flex w-full flex-col items-center justify-center overflow-hidden px-5 pb-12 pt-28 sm:px-4 sm:py-8 sm:pt-24">
        <div className="relative flex w-full flex-col items-center justify-between gap-8 lg:flex-row lg:gap-16">
          <Reveal className="relative flex w-full flex-col items-start justify-center gap-6 lg:w-1/2">
            <header className="contents">
              <p className="text-base uppercase tracking-wider text-white/80 sm:text-lg">HELLO, I&apos;M</p>
              <h1 id="hero-title" className="text-4xl font-bold text-cyan-400 drop-shadow-[0_0_24px_rgba(34,211,238,0.35)] sm:text-6xl md:text-7xl lg:text-8xl">
                {content.name}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{content.role}</p>
              <p className="mt-4 text-xl font-bold uppercase tracking-wide text-cyan-400 sm:text-2xl md:text-3xl">
                {content.heroLead}
              </p>
            </header>
          </Reveal>

          <Reveal className="relative flex w-full items-center justify-center lg:w-1/2" delay={0.15}>
            <div className="hero-image-wrap relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96" data-cursor="interactive">
              <div className="absolute inset-0 rounded-full bg-yellow-400/20 blur-3xl animate-pulse" />
              <div className="absolute inset-4 rounded-full bg-gradient-to-br from-orange-500/30 via-pink-500/30 to-purple-500/30 blur-2xl" />
              <div className="absolute -inset-4 rounded-full border border-cyan-300/20" />
              <div className="absolute -inset-10 rounded-full border border-fuchsia-400/10 animate-spin-slow" />
              <div className="hero-image-shell relative h-full w-full overflow-hidden rounded-full border-4 border-yellow-400/50 shadow-2xl">
                <Image
                  src={content.profileImage}
                  alt={`${content.name} portrait`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 320px, 384px"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
