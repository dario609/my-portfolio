"use client";

import Image from "next/image";
import { ArrowUpRight, Search, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { FilterSelect } from "@/components/ui/filter-select";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import type { Project, ProjectCategory, ProjectLink, SiteContent } from "@/types/portfolio";

interface ProjectsSectionProps {
  content: SiteContent;
}

type ExtendedProject = Project & {
  siteInfo?: string;
  experienceSummary?: string;
  developmentDate?: string;
  overview?: string;
  details?: string[];
};

const EXTRA_TAG_PATTERN = /^\+\s*\d+$/i;
const INITIAL_VISIBLE_PROJECTS = 6;
const LOAD_MORE_STEP = 3;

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
  javascript: "JavaScript",
  reactjs: "React",
  nodejs: "Node.js",
  mongodb: "MongoDB",
  postgresql: "PostgreSQL",
  mysql: "MySQL",
  dotnet: ".NET",
  "spring boot": "Spring Boot",
  "c sharp": "C#",
  web3: "Web3",
};

const STACK_TAGS = new Set(
  [
    "React",
    "Next.js",
    "Vue",
    "Nuxt",
    "Angular",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express",
    "NestJS",
    "PHP",
    "Laravel",
    "Python",
    "Django",
    "FastAPI",
    "Flask",
    "C#",
    ".NET",
    "Java",
    "Spring Boot",
    "Kotlin",
    "Swift",
    "Flutter",
    "React Native",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "GraphQL",
    "REST API",
    "Tailwind CSS",
    "Bootstrap",
    "Solidity",
    "Rust",
    "Solana",
    "Web3",
    "Smart Contracts",
    "OpenAI",
    "LangChain",
    "TensorFlow",
    "Unity",
    "Unity Engine",
    "WebXR",
    "Anchor",
  ].map((tag) => tag.toLowerCase()),
);

function normalizeTag(tag: string) {
  const cleaned = tag.trim().replace(/:+$/, "").replace(/\s+/g, " ");
  const aliasKey = cleaned.toLowerCase().replace(/[._-]/g, " ");
  return TAG_ALIASES[aliasKey] ?? cleaned;
}

function isFilterableTag(tag: string) {
  const cleaned = tag.trim().toLowerCase();
  return cleaned.length > 0 && !EXTRA_TAG_PATTERN.test(tag.trim()) && cleaned !== "+ more";
}

function uniqueTags(tags: string[]) {
  return Array.from(new Set(tags));
}

function isStackTag(tag: string) {
  return STACK_TAGS.has(tag.toLowerCase());
}

function getCleanLegacyTags(project: Project) {
  return uniqueTags(((project.tags ?? []) as string[]).filter(isFilterableTag).map(normalizeTag));
}

function getProjectTagGroups(project: Project) {
  const legacyTags = getCleanLegacyTags(project);

  const explicitStackTags = uniqueTags(
    ((project.stackTags ?? []) as string[]).filter(isFilterableTag).map(normalizeTag),
  );

  const explicitDetailTags = uniqueTags(
    ((project.detailTags ?? []) as string[]).filter(isFilterableTag).map(normalizeTag),
  );

  const inferredStackTags = legacyTags.filter(isStackTag);
  const inferredDetailTags = legacyTags.filter((tag) => !isStackTag(tag));

  return {
    stackTags: uniqueTags(
      explicitStackTags.length > 0 ? [...explicitStackTags, ...inferredStackTags] : inferredStackTags,
    ),
    detailTags: uniqueTags(
      explicitDetailTags.length > 0 ? [...explicitDetailTags, ...inferredDetailTags] : inferredDetailTags,
    ),
  };
}

function isValidUrl(url?: string | null) {
  return !!url && /^https?:\/\//i.test(url.trim());
}

function getProjectLinks(project: Project): ProjectLink[] {
  const normalizedLinks =
    (project.links ?? [])
      .filter((link) => link && isValidUrl(link.url))
      .map((link) => ({
        label: link.label?.trim() || link.platform?.trim() || "Visit site",
        url: link.url.trim(),
        platform: link.platform,
      })) ?? [];

  if (normalizedLinks.length > 0) {
    const seen = new Set<string>();

    return normalizedLinks.filter((link) => {
      if (seen.has(link.url)) return false;
      seen.add(link.url);
      return true;
    });
  }

  if (isValidUrl(project.href)) {
    return [
      {
        label: "Visit site",
        url: project.href!.trim(),
        platform: "Web",
      },
    ];
  }

  return [];
}

function getDisplayUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }
}

function getCategoryPillClass(active: boolean) {
  return active
    ? "rounded-lg border border-cyan-300/45 bg-cyan-400 px-4 py-2 text-sm font-semibold text-black shadow-[0_0_26px_rgba(34,211,238,0.28)] transition-all duration-300"
    : "rounded-lg border border-white/10 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-white/20 hover:bg-white/[0.12]";
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedDetailTag, setSelectedDetailTag] = useState<string>("All subcategories");
  const [detailTagSearch, setDetailTagSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const availableDetailTags = useMemo(() => {
    const tags = new Set<string>();

    content.projects.forEach((project) => {
      getProjectTagGroups(project).detailTags.forEach((tag) => tags.add(tag));
    });

    return ["All subcategories", ...Array.from(tags).sort((a, b) => a.localeCompare(b))];
  }, [content.projects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = detailTagSearch.trim().toLowerCase();

    return content.projects.filter((project) => {
      const { detailTags } = getProjectTagGroups(project);

      const matchesCategory =
        activeCategory === "All" || project.categories.includes(activeCategory);

      const matchesSelectedDetailTag =
        selectedDetailTag === "All subcategories" || detailTags.includes(selectedDetailTag);

      const matchesSearch =
        normalizedQuery.length === 0 ||
        detailTags.some((tag) => tag.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesSelectedDetailTag && matchesSearch;
    });
  }, [activeCategory, content.projects, detailTagSearch, selectedDetailTag]);

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE_PROJECTS);
  }, [activeCategory, selectedDetailTag, detailTagSearch]);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const remainingProjects = Math.max(filteredProjects.length - visibleProjects.length, 0);
  const hasMoreProjects = remainingProjects > 0;

  const modalProject = selectedProject as ExtendedProject | null;
  const modalLinks = modalProject ? getProjectLinks(modalProject) : [];
  const modalTags = modalProject
    ? getProjectTagGroups(modalProject)
    : { stackTags: [], detailTags: [] };

  return (
    <>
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
                  Clean summary on the card. Full project details inside the modal.
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/60 backdrop-blur-xl">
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
                      label="Subcategory tag"
                      value={selectedDetailTag}
                      onChange={setSelectedDetailTag}
                      options={availableDetailTags}
                    />
                  </div>

                  <div className="flex h-full flex-col gap-4">
                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                      <label className="flex flex-col gap-2 text-sm text-white/70">
                        <span className="text-sm font-semibold text-white/92">
                          Search subcategory tags
                        </span>
                        <div className="group flex h-[56px] items-center gap-3 rounded-xl border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,29,0.96),rgba(6,10,20,0.92))] px-4 shadow-[0_0_0_1px_rgba(34,211,238,0.04),0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 focus-within:border-cyan-300/60">
                          <Search className="h-4 w-4 shrink-0 text-white/35 transition duration-300 group-focus-within:text-cyan-300" />
                          <input
                            value={detailTagSearch}
                            onChange={(event) => setDetailTagSearch(event.target.value)}
                            placeholder="Search WooCommerce, blockchain, trading..."
                            className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                          />
                        </div>
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory("All");
                          setSelectedDetailTag("All subcategories");
                          setDetailTagSearch("");
                        }}
                        className="flex h-[56px] items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/12 px-5 text-sm font-semibold text-cyan-200 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/18 hover:text-white"
                      >
                        Reset filters
                      </button>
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
                    Try another subcategory tag or reset the filters.
                  </p>
                </div>
              </Reveal>
            ) : (
              <>
                <div className="relative mt-1 grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {visibleProjects.map((project, index) => {
                    const { detailTags, stackTags } = getProjectTagGroups(project);
                    const links = getProjectLinks(project);
                    const primaryLink = links[0];
                    const visibleStackTags = stackTags.slice(0, 2);
                    const visibleDetailTags = detailTags.slice(0, 2);
                    const primaryCategory = project.categories[0] ?? "Project";

                    const openProject = () => setSelectedProject(project);
                    const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openProject();
                      }
                    };

                    return (
                      <Reveal
                        key={`${activeCategory}-${selectedDetailTag}-${project.title}-${project.image}`}
                        delay={Math.min(index * 0.04, 0.2)}
                      >
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={openProject}
                          onKeyDown={handleCardKeyDown}
                          data-cursor="interactive"
                          aria-label={`Open ${project.title} details`}
                          className="block h-full cursor-pointer outline-none"
                        >
                          <SpotlightCard className="group h-full overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-0 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/35 focus-within:border-cyan-400/35">
                            <div className="border-b border-white/8 p-4">
                              <div className="mb-3">
                                <span className="inline-flex rounded-lg border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200">
                                  {primaryCategory}
                                </span>
                              </div>

                              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/8 bg-[#09111f]">
                                <Image
                                  src={project.image}
                                  alt={project.title}
                                  fill
                                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                  className="object-contain object-center p-2 transition-transform duration-500 group-hover:scale-[1.01]"
                                />
                              </div>
                            </div>

                            <div className="flex min-h-[320px] flex-col p-6">
                              <div className="space-y-3">
                                <h3 className="line-clamp-2 text-[1.35rem] font-semibold leading-tight text-white">
                                  {project.title}
                                </h3>

                                <p className="line-clamp-3 text-sm leading-7 text-white/68">
                                  {project.description}
                                </p>
                              </div>

                              {primaryLink ? (
                                <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                                    Live URL
                                  </p>
                                  <p className="mt-1 truncate text-sm font-medium text-white/90">
                                    {getDisplayUrl(primaryLink.url)}
                                  </p>
                                </div>
                              ) : null}

                              {visibleStackTags.length > 0 ? (
                                <div className="mt-5">
                                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/38">
                                    Core stack
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {visibleStackTags.map((tag) => (
                                      <span
                                        key={`${project.title}-stack-${tag}`}
                                        className="rounded-lg border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/82"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ) : null}

                              {visibleDetailTags.length > 0 ? (
                                <div className="mt-4">
                                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/38">
                                    Subcategories
                                  </p>
                                  <div className="flex flex-wrap gap-2">
                                    {visibleDetailTags.map((tag) => (
                                      <span
                                        key={`${project.title}-detail-${tag}`}
                                        className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ) : null}
                            </div>
                          </SpotlightCard>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>

                {hasMoreProjects ? (
                  <Reveal className="flex w-full justify-center" delay={0.2}>
                    <button
                      type="button"
                      onClick={() => setVisibleCount((current) => current + LOAD_MORE_STEP)}
                      className="group inline-flex min-w-[220px] items-center justify-center gap-3 rounded-lg border border-cyan-400/35 bg-[linear-gradient(180deg,rgba(34,211,238,0.14),rgba(34,211,238,0.08))] px-6 py-3 text-sm font-semibold text-cyan-100 shadow-[0_18px_45px_rgba(0,0,0,0.28)] backdrop-blur-md transition duration-300 hover:border-cyan-300/60 hover:bg-[linear-gradient(180deg,rgba(34,211,238,0.2),rgba(34,211,238,0.12))] hover:text-white"
                    >
                      More projects
                      <span className="rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs text-white/75 transition duration-300 group-hover:text-white">
                        {remainingProjects} left
                      </span>
                    </button>
                  </Reveal>
                ) : null}
              </>
            )}
          </div>
        </div>
      </section>

      {modalProject ? (
  <div
    className="fixed inset-0 z-[120] flex items-center justify-center bg-[#020617]/82 px-4 py-6 backdrop-blur-md"
    onClick={() => setSelectedProject(null)}
  >
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${modalProject.title} details`}
      onClick={(event) => event.stopPropagation()}
      className="custom-scrollbar relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,29,0.98),rgba(5,9,18,0.98))] shadow-[0_30px_120px_rgba(0,0,0,0.5)]"
    >
      <button
        type="button"
        aria-label="Close details"
        onClick={() => setSelectedProject(null)}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-black/30 text-white/75 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/14 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="grid gap-0 lg:grid-cols-[minmax(340px,430px)_minmax(0,1fr)]">
        <div className="border-r border-white/8 bg-[#071120] p-6">
          <div className="mb-4 flex flex-wrap gap-2">
            {modalProject.categories.map((category) => (
              <span
                key={`${modalProject.title}-${category}`}
                className="rounded-md border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200"
              >
                {category}
              </span>
            ))}
          </div>

          <div className="rounded-lg border border-white/10 bg-[#0b1322] p-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-white/8 bg-[#0d1628]">
              <Image
                src={modalProject.image}
                alt={modalProject.title}
                fill
                sizes="(max-width: 1024px) 100vw, 430px"
                className="object-contain object-center p-2"
              />
            </div>
          </div>

          {modalLinks.length > 0 ? (
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Live URLs
              </p>

              <div className="mt-3 space-y-3">
                {modalLinks.map((link) => (
                  <a
                    key={`${modalProject.title}-${link.label}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="interactive"
                    className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/10"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white">{link.label}</p>
                      <p className="truncate text-xs text-white/55">{link.url}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-white/55" />
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="p-6 md:p-8">
          <div className="space-y-6">
            <div className="space-y-4 pr-12">
              <h3 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                {modalProject.title}
              </h3>

              <p className="text-base leading-8 text-white/72">
                {modalProject.description}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Business overview
                </p>
                <p className="mt-3 text-sm leading-7 text-white/75">
                  {modalProject.siteInfo?.trim() ||
                    modalProject.overview?.trim() ||
                    "A production-focused digital product delivered with attention to usability, performance, and business outcomes."}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Development contribution
                </p>
                <p className="mt-3 text-sm leading-7 text-white/75">
                  {modalProject.experienceSummary?.trim() ||
                    "Handled implementation across UI, frontend architecture, integration flow, and production-ready refinement to support a stable release."}
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {modalTags.stackTags.length > 0 ? (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                    Core tech stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modalTags.stackTags.map((tag) => (
                      <span
                        key={`${modalProject.title}-stack-${tag}`}
                        className="rounded-md border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/82"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {modalTags.detailTags.length > 0 ? (
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                    Solution categories
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modalTags.detailTags.map((tag) => (
                      <span
                        key={`${modalProject.title}-detail-${tag}`}
                        className="rounded-md border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {modalProject.developmentDate?.trim() ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Delivery timeline
                </p>
                <p className="mt-3 text-sm leading-7 text-white/75">
                  {modalProject.developmentDate}
                </p>
              </div>
            ) : null}

            {modalProject.details && modalProject.details.length > 0 ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Project highlights
                </p>

                <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
                  {modalProject.details.map((detail, detailIndex) => (
                    <li
                      key={`${modalProject.title}-detail-line-${detailIndex}`}
                      className="rounded-lg border border-white/8 bg-black/10 px-4 py-3"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  </div>
) : null}
    </>
  );
}