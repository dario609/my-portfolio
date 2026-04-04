import { Reveal } from "@/components/ui/reveal";
import type { SiteContent } from "@/types/portfolio";

interface AboutSectionProps {
  content: SiteContent;
}

function splitParagraphs(paragraphs: string[]) {
  const [first = "", second = ""] = paragraphs;
  return { first, second };
}

export function AboutSection({ content }: AboutSectionProps) {
  const { first, second } = splitParagraphs(content.about);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative flex min-h-[100svh] w-full scroll-mt-24 flex-col items-center justify-center overflow-hidden bg-[var(--bgColor)]"
    >
      <div className="absolute inset-0 bg-[url('/stars.svg')] bg-cover bg-center opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />

      <div className="constrained-width relative z-20 flex w-full flex-col overflow-hidden px-5 py-20 pt-28 sm:p-4 sm:py-16">
        <div className="relative flex w-full flex-col items-start gap-12">
          <Reveal className="relative flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <h2 id="about-title" className="glow-title whitespace-nowrap bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl md:text-4xl">
              {content.aboutTitle}
            </h2>
            <div className="section-line relative h-px w-full bg-gradient-to-r from-purple-500 via-pink-500 to-transparent sm:ml-4 sm:flex-1" />
          </Reveal>

          <div className="mt-8 flex w-full flex-col items-center justify-between gap-12 lg:flex-row">
            <Reveal className="relative flex w-full items-center justify-center lg:w-2/5">
              <div className="relative h-64 w-64 sm:h-80 sm:w-80">
                <div className="absolute inset-0 animate-pulse rounded-full bg-purple-500/20 blur-3xl" />
                <div className="absolute inset-0 animate-pulse rounded-full bg-cyan-500/10 blur-2xl" style={{ animationDelay: "1s" }} />
                <div className="relative flex h-full w-full items-center justify-center">
                  <div
                    className="tech-core relative z-10 flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border-2 border-purple-400/50 bg-transparent shadow-2xl sm:h-64 sm:w-64"
                    style={{ boxShadow: "0 0 30px rgba(168, 85, 247, 0.6), 0 0 60px rgba(59, 130, 246, 0.4), inset 0 0 30px rgba(255, 255, 255, 0.08)" }}
                  >
                    <div className="absolute inset-0 animate-shimmer bg-gradient-to-br from-transparent via-white/5 to-transparent" />
                    <div className="orbit-dot one" />
                    <div className="orbit-dot two" />
                    <div className="orbit-dot three" />
                  </div>
                </div>
                <div className="orbit-ring" />
                <div className="orbit-ring secondary" />
                <div className="orbit-ring tertiary" />
              </div>
            </Reveal>

            <Reveal className="flex w-full flex-col items-start justify-center gap-6 lg:w-3/5" delay={0.12}>
              <p className="text-base leading-8 text-white/80 sm:text-lg">{first}</p>
              <p className="text-base leading-8 text-white/80 sm:text-lg">{second}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
