import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { SiteContent } from "@/types/portfolio";

interface SkillsSectionProps {
  content: SiteContent;
}

export function SkillsSection({ content }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative flex min-h-[100svh] w-full scroll-mt-24 flex-col items-center justify-center overflow-hidden bg-[var(--bgColor)]"
    >
      <div className="absolute inset-0 bg-[url('/stars.svg')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />

      <div className="constrained-width relative z-20 flex w-full flex-col overflow-hidden px-5 py-20 pt-28 sm:p-4 sm:py-16">
        <div className="relative flex w-full flex-col items-start gap-12">
          <Reveal className="relative flex w-full flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
            <h2 id="skills-title" className="whitespace-nowrap text-2xl font-bold text-white sm:text-3xl md:text-4xl">&lt; Tech Stack /&gt;</h2>
            <div className="h-px w-full bg-gradient-to-r from-purple-500 via-pink-500 to-transparent sm:ml-4 sm:flex-1" />
          </Reveal>

          <div className="relative mt-8 grid w-full grid-cols-4 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-10">
            {content.skills.map((skill, index) => (
              <Reveal key={skill.name} delay={Math.min(index * 0.02, 0.18)}>
                <SpotlightCard className="group relative aspect-square w-full rounded-lg border border-white/10 bg-white/5 p-2 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10 sm:p-3 md:p-4">
                  <div className="relative flex h-full w-full flex-col items-center justify-center gap-2">
                    <div className="relative flex h-8 w-8 items-center justify-center sm:h-12 sm:w-12 md:h-14 md:w-14 lg:h-16 lg:w-16">
                      {skill.icon ? (
                        <Image
                          src={skill.icon}
                          alt={`${skill.name} logo`}
                          width={64}
                          height={64}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-lg bg-cyan-400/20 text-sm font-semibold text-cyan-300">
                          {skill.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <p className="text-center text-[10px] font-medium leading-tight text-white sm:text-xs md:text-sm">{skill.name}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
