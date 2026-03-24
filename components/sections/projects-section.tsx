"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { ProjectCategory, SiteContent } from "@/types/portfolio";

interface ProjectsSectionProps {
  content: SiteContent;
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return content.projects;
    return content.projects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory, content.projects]);

  return (
    <section
      id="projects"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[var(--bgColor)]"
    >
      <div className="absolute inset-0 bg-[url('/stars.svg')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />

      <div className="constrained-width relative z-20 flex w-full flex-col overflow-hidden p-4 py-16">
        <div className="relative flex w-full flex-col items-start gap-12">
          <Reveal className="relative flex w-full flex-row items-center gap-4">
            <h2 className="whitespace-nowrap text-2xl font-bold text-white sm:text-3xl md:text-4xl">&lt; My Projects &gt;</h2>
            <div className="ml-4 h-px flex-1 bg-gradient-to-r from-purple-500 via-pink-500 to-transparent" />
          </Reveal>

          <Reveal className="relative mt-4 flex w-full flex-wrap items-center justify-center gap-3" delay={0.08}>
            {content.projectCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <Magnetic key={category} className="inline-flex">
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    data-cursor="interactive"
                    className={active
                      ? "filter-pill-active rounded-full border border-cyan-300/50 bg-cyan-400 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_26px_rgba(34,211,238,0.28)] transition-all duration-300"
                      : "filter-pill rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-white/20"}
                  >
                    {category}
                  </button>
                </Magnetic>
              );
            })}
          </Reveal>

          <div className="relative mt-8 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <Reveal key={`${activeCategory}-${project.title}-${project.image}`} delay={Math.min(index * 0.03, 0.18)}>
                <SpotlightCard className="group relative w-full overflow-hidden rounded-lg border border-white/10 bg-white/5 p-0 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`project-${project.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Visit ${project.title}`}
                        data-cursor="interactive"
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/45 backdrop-blur transition-colors hover:bg-cyan-400"
                      >
                        <ArrowUpRight className="h-4 w-4 text-white" />
                      </a>
                    ) : null}
                  </div>

                  <div className="relative flex w-full flex-col items-start gap-3 p-4">
                    <h3 className="text-lg font-bold text-white">{project.title}</h3>
                    <p className="line-clamp-2 text-sm text-white/70">{project.description}</p>
                    <div className="relative mt-2 flex w-full flex-wrap items-center gap-2 justify-between">
                      {project.tags.map((tag) => {
                        const compact = /^\+\s?\d+$/i.test(tag) || /^\+\d+$/i.test(tag);
                        return (
                          <span
                            key={`${project.title}-${tag}`}
                            className={compact
                              ? "px-2 py-1 text-xs font-medium text-white/50"
                              : "rounded-full border border-cyan-400/30 bg-cyan-400/20 px-2 py-1 text-xs font-medium text-cyan-300"}
                          >
                            {tag}
                          </span>
                        );
                      })}
                    </div>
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
