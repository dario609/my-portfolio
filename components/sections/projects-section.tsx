"use client";

import Image from "next/image";
import { ArrowUpRight, Search, Sparkles } from "lucide-react";
import { FilterSelect } from "@/components/ui/filter-select";
import { useEffect, useMemo, useState } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { Project, ProjectCategory, SiteContent } from "@/types/portfolio";

interface ProjectsSectionProps {
  content: SiteContent;
}

const EXTRA_TAG_PATTERN = /^\+\s*\d+$/i;
const INITIAL_VISIBLE_PROJECTS = 6;
const LOAD_MORE_STEP = 6;

const TAG_ALIASES: Record<string, string> = {
  aiagent: "AI Agent",
  "ai development": "AI Development",
  "ai developement": "AI Development",
  defi: "DeFi",
  next: "Next.js",
  nextjs: "Next.js",
  "smart contract": "Smart Contracts",
  smartcontract: "Smart Contracts",
  typescript: "TypeScript",
  web3: "Web3",
};

function normalizeTag(tag: string) {
  const cleaned = tag.trim().replace(/:+$/, "").replace(/\s+/g, " ");
  const aliasKey = cleaned.toLowerCase().replace(/[._-]/g, " ");
  return TAG_ALIASES[aliasKey] ?? cleaned;
}

function isFilterableTag(tag: string) {
  const cleaned = tag.trim().toLowerCase();
  return !EXTRA_TAG_PATTERN.test(tag.trim()) && cleaned !== "+ more";
}

function getNormalizedProjectTags(project: Project) {
  return project.tags.filter(isFilterableTag).map(normalizeTag);
}

function getCategoryPillClass(active: boolean) {
  return active
    ? "filter-pill-active rounded-full border border-cyan-300/45 bg-cyan-400 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_26px_rgba(34,211,238,0.28)] transition-all duration-300"
    : "filter-pill rounded-full border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-white/20 hover:bg-white/[0.12]";
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedStack, setSelectedStack] = useState<string>("All tags");
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_PROJECTS);

  const availableStacks = useMemo(() => {
    const tags = new Set<string>();

    content.projects.forEach((project) => {
      getNormalizedProjectTags(project).forEach((tag) => tags.add(tag));
    });

    return ["All tags", ...Array.from(tags).sort((a, b) => a.localeCompare(b))];
  }, [content.projects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchTerm.trim().toLowerCase();

    return content.projects.filter((project) => {
      const normalizedTags = getNormalizedProjectTags(project);

      const matchesCategory =
        activeCategory === "All" || project.categories.includes(activeCategory);

      const matchesStack =
        selectedStack === "All tags" || normalizedTags.includes(selectedStack);

      const matchesSearch =
        normalizedQuery.length === 0 ||
        [project.title, project.description, ...project.categories, ...normalizedTags]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCategory && matchesStack && matchesSearch;
    });
  }, [activeCategory, content.projects, searchTerm, selectedStack]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_PROJECTS);
  }, [activeCategory, selectedStack, searchTerm]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const remainingProjects = Math.max(filteredProjects.length - visibleProjects.length, 0);
  const hasMoreProjects = remainingProjects > 0;
  const hasActiveFilters =
    activeCategory !== "All" || selectedStack !== "All tags" || searchTerm.trim().length > 0;

  return (
    <section
      id="projects"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[var(--bgColor)]"
    >
      <div className="absolute inset-0 bg-[url('/stars.svg')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />

      <div className="constrained-width relative z-20 flex w-full flex-col overflow-hidden px-4 py-20">
        <div className="relative flex w-full flex-col items-start gap-10">
          <Reveal className="relative flex w-full flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-3 text-cyan-300/80">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-[0.26em] text-cyan-300/80">
                  Selected Work
                </span>
              </div>

              <div className="flex w-full flex-row items-center gap-4">
                <h2 className="whitespace-nowrap text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                  &lt; My Projects &gt;
                </h2>
                <div className="ml-4 hidden h-px flex-1 bg-gradient-to-r from-cyan-400/80 via-purple-500/70 to-transparent md:block" />
              </div>

              <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
                A focused project gallery designed to feel cleaner and easier to browse: six cards up front,
                stronger filtering, and a progressive “More projects” reveal instead of an overloaded wall of content.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/60 backdrop-blur-xl">
              <span className="text-white">{content.projects.length}+</span> shipped project examples
            </div>
          </Reveal>

          <Reveal className="relative w-full" delay={0.08}>
            <div className="custom-scrollbar flex w-full gap-3 overflow-x-auto pb-2">
              {content.projectCategories.map((category) => {
                const active = activeCategory === category;

                return (
                  <Magnetic key={category} className="inline-flex shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      data-cursor="interactive"
                      className={getCategoryPillClass(active)}
                    >
                      {category}
                    </button>
                  </Magnetic>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="w-full" delay={0.12}>
            <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))] p-4 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-5 lg:p-6">
              <div className="grid gap-4 xl:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] xl:items-stretch">
                <div>
                  <FilterSelect
                    label="Tag"
                    value={selectedStack}
                    onChange={setSelectedStack}
                    options={availableStacks}
                  />
                </div>

                <div className="flex h-full flex-col gap-4">
                  <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                    <label className="flex flex-col gap-2 text-sm text-white/70">
                      <span className="text-sm font-semibold text-white/92">Keyword</span>
                      <div className="group flex h-[56px] items-center gap-3 rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,29,0.96),rgba(6,10,20,0.92))] px-4 shadow-[0_0_0_1px_rgba(34,211,238,0.04),0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 focus-within:border-cyan-300/60 focus-within:shadow-[0_0_0_1px_rgba(34,211,238,0.1),0_18px_55px_rgba(0,0,0,0.45)]">
                        <Search className="h-4 w-4 shrink-0 text-white/35 transition duration-300 group-focus-within:text-cyan-300" />
                        <input
                          value={searchTerm}
                          onChange={(event) => setSearchTerm(event.target.value)}
                          placeholder="Search title, stack, or industry"
                          className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                        />
                      </div>
                    </label>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("All");
                        setSelectedStack("All tags");
                        setSearchTerm("");
                      }}
                      className="flex h-[56px] items-center justify-center rounded-[22px] border border-cyan-400/35 bg-cyan-400/12 px-5 text-sm font-semibold text-cyan-200 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/18 hover:text-white"
                    >
                      Reset filters
                    </button>
                  </div>

                  <div className="mt-auto grid gap-3 rounded-[24px] border border-white/8 bg-black/10 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-white/55">
                      <span className="uppercase tracking-[0.2em] text-white/40">Active view</span>
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/12 px-3 py-1 font-medium text-cyan-200">
                        {activeCategory}
                      </span>
                      {selectedStack !== "All tags" ? (
                        <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 font-medium text-white/80">
                          {selectedStack}
                        </span>
                      ) : null}
                      {searchTerm.trim() ? (
                        <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 font-medium text-white/80">
                          “{searchTerm.trim()}”
                        </span>
                      ) : null}
                    </div>

                    <p className="text-sm text-white/60 sm:text-right">
                      Showing <span className="font-semibold text-white">{visibleProjects.length}</span> of{" "}
                      <span className="font-semibold text-white">{filteredProjects.length}</span> project
                      {filteredProjects.length === 1 ? "" : "s"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {filteredProjects.length === 0 ? (
            <Reveal className="w-full" delay={0.16}>
              <div className="w-full rounded-[30px] border border-dashed border-white/10 bg-white/[0.04] px-6 py-14 text-center backdrop-blur-md">
                <p className="text-lg font-semibold text-white">No projects match the current filters.</p>
                <p className="mt-3 text-sm text-white/60">
                  Try a broader category, clear the keyword, or reset the tag filter.
                </p>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setSelectedStack("All tags");
                      setSearchTerm("");
                    }}
                    className="mt-6 inline-flex items-center justify-center rounded-full border border-cyan-400/35 bg-cyan-400/12 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/18 hover:text-white"
                  >
                    Show all projects
                  </button>
                ) : null}
              </div>
            </Reveal>
          ) : (
            <>
              <div className="relative mt-1 grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:auto-rows-fr">
                {visibleProjects.map((project, index) => {
                  const normalizedTags = getNormalizedProjectTags(project);
                  const visibleTags = normalizedTags.slice(0, 2);
                  const hiddenTagCount = Math.max(normalizedTags.length - visibleTags.length, 0);
                  const primaryCategory = project.categories[0] ?? "Project";

                  return (
                    <Reveal
                      key={`${activeCategory}-${selectedStack}-${project.title}-${project.image}`}
                      delay={Math.min(index * 0.04, 0.2)}
                    >
                      <SpotlightCard className="group relative h-full overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-0 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/45">
                        <div className="relative aspect-[16/10] w-full overflow-hidden">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/28 to-transparent opacity-95" />
                          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#020617]/78 to-transparent" />

                          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                            <span className="rounded-full border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200">
                              {primaryCategory}
                            </span>
                          </div>

                          {project.href ? (
                            <a
                              href={project.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Visit ${project.title}`}
                              data-cursor="interactive"
                              className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:border-cyan-300/60 hover:bg-cyan-400 hover:text-black focus:translate-y-0 focus:opacity-100"
                            >
                              <ArrowUpRight className="h-4 w-4" />
                            </a>
                          ) : null}
                        </div>

                        <div className="relative flex min-h-[238px] flex-col gap-4 p-5 sm:p-6">
                          <div className="space-y-3">
                            <h3 className="line-clamp-2 text-xl font-semibold tracking-tight text-white">
                              {project.title}
                            </h3>
                            <p className="line-clamp-3 text-sm leading-7 text-white/68">
                              {project.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {visibleTags.map((tag) => (
                              <span
                                key={`${project.title}-${tag}`}
                                className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/78"
                              >
                                {tag}
                              </span>
                            ))}
                            {hiddenTagCount > 0 ? (
                              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/55">
                                +{hiddenTagCount}
                              </span>
                            ) : null}
                          </div>

                          <div className="mt-auto flex items-center justify-between gap-4 border-t border-white/8 pt-4">
                            <div className="line-clamp-2 text-xs uppercase tracking-[0.18em] text-white/40">
                              {project.categories.join(" • ")}
                            </div>

                            {project.href ? (
                              <a
                                href={project.href}
                                target="_blank"
                                rel="noreferrer"
                                data-cursor="interactive"
                                className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cyan-200 transition duration-300 hover:text-white"
                              >
                                View project
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            ) : (
                              <span className="text-sm font-semibold text-white/45">Preview only</span>
                            )}
                          </div>
                        </div>
                      </SpotlightCard>
                    </Reveal>
                  );
                })}
              </div>

              {hasMoreProjects ? (
                <Reveal className="flex w-full justify-center" delay={0.2}>
                  <button
                    type="button"
                    onClick={() => setVisibleCount((current) => current + LOAD_MORE_STEP)}
                    className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full border border-cyan-400/35 bg-[linear-gradient(180deg,rgba(34,211,238,0.14),rgba(34,211,238,0.08))] px-6 py-3 text-sm font-semibold text-cyan-100 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 hover:border-cyan-300/60 hover:bg-[linear-gradient(180deg,rgba(34,211,238,0.2),rgba(34,211,238,0.12))] hover:text-white"
                  >
                    More projects
                    <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs text-white/75 transition duration-300 group-hover:text-white">
                      {remainingProjects} left
                    </span>
                  </button>
                </Reveal>
              ) : filteredProjects.length > INITIAL_VISIBLE_PROJECTS ? (
                <Reveal className="flex w-full justify-center" delay={0.18}>
                  <p className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-white/55 backdrop-blur-md">
                    You’ve reached the end of this selection.
                  </p>
                </Reveal>
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
