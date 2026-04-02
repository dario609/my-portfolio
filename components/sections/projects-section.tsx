"use client";

import Image from "next/image";
import { ArrowUpRight, BarChart3, Bot, Briefcase, Building2, ChevronDown, ChevronLeft, ChevronRight, Cloud, Gamepad2, HeartPulse, Hexagon, Landmark, LayoutGrid, MessageCircle, Palette, PenTool, Rows3, Search, Smartphone, Sparkles, Star, Store, Users, X, ImageIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { FilterSelect } from "@/components/ui/filter-select";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { DEFAULT_PROJECT_CATEGORY_ID, buildProjectCategoryDefinitions, resolveProjectCategoryIds } from "@/lib/portfolio-taxonomy";
import type { Project, ProjectCategory, ProjectLink, SiteContent } from "@/types/portfolio";

interface ProjectsSectionProps {
  content: SiteContent;
}

type ExtendedProject = Project & {
  siteInfo?: string;
  experienceSummary?: string;
  developmentDate?: string;
  overview?: string;
  contribution?: string;
  details?: string[];
  entryType?: "project" | "theme" | "reference";
  recommended?: boolean;
};

type ProjectSortOption =
  | "latest"
  | "oldest"
  | "top-badge"
  | "low-badge"
  | "title-asc"
  | "title-desc";

type ProjectViewMode = "cards" | "list" | "image";

const PROJECT_SORT_OPTIONS: Array<{ value: ProjectSortOption; label: string }> = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "top-badge", label: "Top badge" },
  { value: "low-badge", label: "Low badge" },
  { value: "title-asc", label: "Title A–Z" },
  { value: "title-desc", label: "Title Z–A" },
];

const EXTRA_TAG_PATTERN = /^\+\s*\d+$/i;

const PROJECT_VIEW_CONFIG: Record<ProjectViewMode, { initial: number; step: number }> = {
  cards: { initial: 6, step: 6 },
  image: { initial: 10, step: 10 },
  list: { initial: 10, step: 10 },
};

function getInitialVisibleCount(view: ProjectViewMode) {
  return PROJECT_VIEW_CONFIG[view].initial;
}

function getLoadMoreStep(view: ProjectViewMode) {
  return PROJECT_VIEW_CONFIG[view].step;
}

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
  "vue js": "Vue.js",
  vuejs: "Vue.js",
  "nuxt js": "Nuxt.js",
  nuxtjs: "Nuxt.js",
  tailwindcss: "Tailwind CSS",
  tailwind: "Tailwind CSS",
  wordpress: "WordPress",
  webflow: "Webflow",
  squarespace: "Squarespace",
  woocommerce: "WooCommerce",
  shopify: "Shopify",
  magento: "Magento",
  svelte: "Svelte",
  astro: "Astro",
  "alpine js": "Alpine.js",
  aipinejs: "Alpine.js",
  elementor: "Elementor",
  litespeed: "LiteSpeed",
  "umbraco cms": "Umbraco CMS",
  oscommerce: "osCommerce",
  cms: "CMS",
  paypal: "PayPal",
  "make com": "Make",
  n8n: "n8n",
  ios: "iOS",
  android: "Android",
};

const STACK_TAGS = new Set(
  [
    "React",
    "Next.js",
    "Vue",
    "Vue.js",
    "Nuxt",
    "Nuxt.js",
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
    "WordPress",
    "WooCommerce",
    "Shopify",
    "Magento",
    "Webflow",
    "Squarespace",
    "Svelte",
    "Astro",
    "Alpine.js",
    "Elementor",
    "LiteSpeed",
    "Umbraco CMS",
    "osCommerce",
    "CMS",
    "PayPal",
    "Make",
    "n8n",
    "Webhooks",
    "iOS",
    "Android",
    "Mobile App",
    "Mobile Game",
    "Web Application",
    "VPS Hosting",
    "Windows Server",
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

function getFallbackStackTags(project: Project, legacyTags: string[]) {
  const categorySet = new Set(project.categories ?? []);
  const fallback: string[] = [];

  const addFallbackTag = (...tags: string[]) => {
    tags.forEach((tag) => {
      if (tag && !fallback.includes(tag)) {
        fallback.push(tag);
      }
    });
  };

  if (legacyTags.includes("iOS")) addFallbackTag("iOS");
  if (legacyTags.includes("Android")) addFallbackTag("Android");
  if (legacyTags.includes("Mobile App")) addFallbackTag("Mobile App");
  if (legacyTags.includes("Mobile Game")) addFallbackTag("Mobile Game");
  if (legacyTags.includes("Web Application")) addFallbackTag("Web Application");
  if (legacyTags.includes("VPS Hosting")) addFallbackTag("VPS Hosting");
  if (legacyTags.includes("Windows Server")) addFallbackTag("Windows Server");

  if (categorySet.has("Mobile")) {
    addFallbackTag("iOS", "Mobile App");
  }

  if (categorySet.has("Finance")) {
    addFallbackTag("Web3");
  }

  if (categorySet.has("E-commerce")) {
    addFallbackTag("Shopify");
  }

  if (categorySet.has("Automation")) {
    addFallbackTag("Make");
  }

  if (categorySet.has("AI")) {
    addFallbackTag("OpenAI");
  }

  if (categorySet.has("Portfolio") || categorySet.has("Business") || categorySet.has("Web Apps") || categorySet.has("Health") || categorySet.has("Real Estate")) {
    addFallbackTag("React");
  }

  return fallback;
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

  const resolvedStackTags = uniqueTags(
    explicitStackTags.length > 0 ? [...explicitStackTags, ...inferredStackTags] : inferredStackTags,
  );

  return {
    stackTags: resolvedStackTags.length > 0 ? resolvedStackTags : getFallbackStackTags(project, legacyTags),
    detailTags: uniqueTags(
      explicitDetailTags.length > 0 ? [...explicitDetailTags, ...inferredDetailTags] : inferredDetailTags,
    ),
  };
}

function isValidUrl(url?: string | null) {
  return !!url && /^https?:\/\//i.test(url.trim());
}

function getProjectDevelopmentDate(project: Project) {
  return project.developmentDate?.trim() || "Jan 2024";
}

function inferPlatformFromUrl(url: string): ProjectLink["platform"] {
  if (/apps\.apple\.com/i.test(url)) return "iOS";
  if (/play\.google\.com/i.test(url)) return "Android";
  return "Web";
}

const MONTH_INDEX: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

function getDevelopmentDateSortValue(project: Project) {
  const rawDate = getProjectDevelopmentDate(project).trim();

  const quarterMatch = rawDate.match(/^Q([1-4])\s+(\d{4})$/i);
  if (quarterMatch) {
    const quarter = Number(quarterMatch[1]);
    const year = Number(quarterMatch[2]);
    return year * 12 + (quarter - 1) * 3;
  }

  const monthYearMatch = rawDate.match(/^([A-Za-z]{3,9})\s+(\d{4})$/);
  if (monthYearMatch) {
    const month = MONTH_INDEX[monthYearMatch[1].toLowerCase()];
    const year = Number(monthYearMatch[2]);

    if (Number.isFinite(month) && Number.isFinite(year)) {
      return year * 12 + month;
    }
  }

  const yearMatch = rawDate.match(/^(\d{4})$/);
  if (yearMatch) {
    return Number(yearMatch[1]) * 12;
  }

  const parsedTimestamp = Date.parse(rawDate);
  if (Number.isFinite(parsedTimestamp)) {
    const parsedDate = new Date(parsedTimestamp);
    return parsedDate.getUTCFullYear() * 12 + parsedDate.getUTCMonth();
  }

  return 0;
}

function compareProjectsByDate(left: Project, right: Project) {
  return getDevelopmentDateSortValue(left) - getDevelopmentDateSortValue(right);
}

function compareProjectsByRating(left: Project, right: Project) {
  return normalizeProjectRating(left.rating) - normalizeProjectRating(right.rating);
}

function compareProjectsByTitle(left: Project, right: Project) {
  return left.title.localeCompare(right.title, undefined, { sensitivity: "base" });
}

function sortProjects(projects: Project[], sortOption: ProjectSortOption) {
  const sorted = [...projects];

  switch (sortOption) {
    case "latest":
      return sorted.sort((left, right) => {
        const byDate = compareProjectsByDate(right, left);
        if (byDate !== 0) return byDate;
        const byRating = compareProjectsByRating(right, left);
        if (byRating !== 0) return byRating;
        return compareProjectsByTitle(left, right);
      });
    case "oldest":
      return sorted.sort((left, right) => {
        const byDate = compareProjectsByDate(left, right);
        if (byDate !== 0) return byDate;
        const byRating = compareProjectsByRating(right, left);
        if (byRating !== 0) return byRating;
        return compareProjectsByTitle(left, right);
      });
    case "top-badge":
      return sorted.sort((left, right) => {
        const byRating = compareProjectsByRating(right, left);
        if (byRating !== 0) return byRating;
        const byDate = compareProjectsByDate(right, left);
        if (byDate !== 0) return byDate;
        return compareProjectsByTitle(left, right);
      });
    case "low-badge":
      return sorted.sort((left, right) => {
        const byRating = compareProjectsByRating(left, right);
        if (byRating !== 0) return byRating;
        const byDate = compareProjectsByDate(right, left);
        if (byDate !== 0) return byDate;
        return compareProjectsByTitle(left, right);
      });
    case "title-desc":
      return sorted.sort((left, right) => compareProjectsByTitle(right, left));
    case "title-asc":
    default:
      return sorted.sort((left, right) => compareProjectsByTitle(left, right));
  }
}

function sortProjectLinks(links: ProjectLink[]) {
  const order: Record<string, number> = {
    iOS: 0,
    Android: 1,
    Web: 2,
    Demo: 3,
    "Case Study": 4,
  };

  return [...links].sort((left, right) => {
    const leftOrder = order[left.platform ?? "Web"] ?? 99;
    const rightOrder = order[right.platform ?? "Web"] ?? 99;

    if (leftOrder !== rightOrder) {
      return leftOrder - rightOrder;
    }

    return left.label.localeCompare(right.label);
  });
}

function dedupeProjectLinks(links: ProjectLink[]) {
  const seen = new Set<string>();

  return links.filter((link) => {
    if (seen.has(link.url)) return false;
    seen.add(link.url);
    return true;
  });
}

function getProjectLinks(project: Project): ProjectLink[] {
  const mobileStoreLinks: ProjectLink[] = [
    isValidUrl(project.iosUrl)
      ? {
          label: "iOS App Store",
          url: project.iosUrl!.trim(),
          platform: "iOS",
        }
      : null,
    isValidUrl(project.androidUrl)
      ? {
          label: "Android Play Store",
          url: project.androidUrl!.trim(),
          platform: "Android",
        }
      : null,
  ].filter(Boolean) as ProjectLink[];

  const normalizedLinks =
    (project.links ?? [])
      .filter((link) => link && isValidUrl(link.url))
      .map((link) => ({
        label: link.label?.trim() || link.platform?.trim() || "Visit site",
        url: link.url.trim(),
        platform: link.platform?.trim() || inferPlatformFromUrl(link.url.trim()),
      })) ?? [];

  const combinedLinks = dedupeProjectLinks(sortProjectLinks([...mobileStoreLinks, ...normalizedLinks]));

  if (combinedLinks.length > 0) {
    return combinedLinks;
  }

  if (isValidUrl(project.href)) {
    const normalizedHref = project.href!.trim();

    return [
      {
        label:
          inferPlatformFromUrl(normalizedHref) === "iOS"
            ? "iOS App Store"
            : inferPlatformFromUrl(normalizedHref) === "Android"
              ? "Android Play Store"
              : "Visit site",
        url: normalizedHref,
        platform: inferPlatformFromUrl(normalizedHref),
      },
    ];
  }

  return [];
}

function getDisplayUrl(url: string) {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    const path = parsed.pathname.replace(/\/+$/, "").replace(/^\/+/, "");
    const query = parsed.searchParams;
    const sharedHosts = new Set([
      "play.google.com",
      "apps.apple.com",
      "demo.creativeitem.com",
      "themes.shopify.com",
      "no.pinterest.com",
      "bootstrapdash.com",
      "creativetim.herokuapp.com",
      "wordpress.zozothemes.com",
      "theme-dawn-demo.myshopify.com",
    ]);

    if (host === "play.google.com") {
      const appId = query.get("id");
      return appId ? `${host} · ${appId}` : `${host}${path ? `/${path}` : ""}`;
    }

    if (host === "apps.apple.com") {
      const segments = path.split("/").filter(Boolean);
      const appSlug = segments.find(
        (segment) => !/^id\d+$/i.test(segment) && !["us", "in", "app"].includes(segment.toLowerCase()),
      );

      return appSlug ? `${host} · ${appSlug}` : `${host}${path ? `/${path}` : ""}`;
    }

    if (sharedHosts.has(host) || query.get("product") || query.get("marketplace")) {
      const product = query.get("product");
      const meaningfulPath = path ? `/${path}` : "";
      const suffix = product ? `/${product}` : meaningfulPath;
      return `${host}${suffix || ""}`;
    }

    return host;
  } catch {
    return url.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  }
}


function getProjectBadgeVisual(badge?: string | null) {
  const normalizedBadge = badge?.trim().toLowerCase();

  if (!normalizedBadge) {
    return null;
  }

  const createBadgeVisual = ({
    label,
    shortLabel,
    Icon,
    medalGradientClassName,
    ribbonGradientClassName,
    glowClassName,
    iconClassName,
    textClassName,
  }: {
    label: string;
    shortLabel: string;
    Icon: typeof Sparkles;
    medalGradientClassName: string;
    ribbonGradientClassName: string;
    glowClassName: string;
    iconClassName: string;
    textClassName: string;
  }) => ({
    label,
    shortLabel,
    Icon,
    medalGradientClassName,
    ribbonGradientClassName,
    glowClassName,
    iconClassName,
    textClassName,
  });

  if (normalizedBadge.includes("ui") || normalizedBadge.includes("ux")) {
    return createBadgeVisual({
      label: "UI/UX",
      shortLabel: "UI/UX",
      Icon: Palette,
      medalGradientClassName: "from-fuchsia-300 via-rose-400 to-violet-500",
      ribbonGradientClassName: "from-fuchsia-400 via-rose-500 to-violet-600",
      glowClassName: "shadow-[0_0_42px_rgba(217,70,239,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("seo")) {
    return createBadgeVisual({
      label: "SEO",
      shortLabel: "SEO",
      Icon: Search,
      medalGradientClassName: "from-emerald-300 via-teal-400 to-cyan-500",
      ribbonGradientClassName: "from-emerald-400 via-teal-500 to-cyan-600",
      glowClassName: "shadow-[0_0_40px_rgba(16,185,129,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("automation")) {
    return createBadgeVisual({
      label: "Automation",
      shortLabel: "AUTO",
      Icon: Bot,
      medalGradientClassName: "from-sky-300 via-blue-400 to-indigo-500",
      ribbonGradientClassName: "from-sky-400 via-blue-500 to-indigo-600",
      glowClassName: "shadow-[0_0_40px_rgba(34,211,238,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("ai")) {
    return createBadgeVisual({
      label: "AI",
      shortLabel: "AI",
      Icon: Sparkles,
      medalGradientClassName: "from-fuchsia-300 via-violet-400 to-indigo-500",
      ribbonGradientClassName: "from-fuchsia-400 via-violet-500 to-indigo-600",
      glowClassName: "shadow-[0_0_42px_rgba(167,139,250,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("fintech")) {
    return createBadgeVisual({
      label: "Fintech",
      shortLabel: "FIN",
      Icon: Landmark,
      medalGradientClassName: "from-amber-300 via-yellow-400 to-orange-400",
      ribbonGradientClassName: "from-amber-400 via-orange-500 to-rose-500",
      glowClassName: "shadow-[0_0_42px_rgba(251,191,36,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("marketplace")) {
    return createBadgeVisual({
      label: "Marketplace",
      shortLabel: "SHOP",
      Icon: Store,
      medalGradientClassName: "from-sky-300 via-blue-400 to-indigo-500",
      ribbonGradientClassName: "from-sky-400 via-blue-500 to-indigo-600",
      glowClassName: "shadow-[0_0_42px_rgba(56,189,248,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("dashboard")) {
    return createBadgeVisual({
      label: "Dashboard",
      shortLabel: "DASH",
      Icon: BarChart3,
      medalGradientClassName: "from-blue-300 via-sky-400 to-cyan-500",
      ribbonGradientClassName: "from-blue-400 via-sky-500 to-cyan-600",
      glowClassName: "shadow-[0_0_42px_rgba(96,165,250,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("health")) {
    return createBadgeVisual({
      label: "HealthTech",
      shortLabel: "HEALTH",
      Icon: HeartPulse,
      medalGradientClassName: "from-rose-300 via-pink-400 to-red-500",
      ribbonGradientClassName: "from-rose-400 via-pink-500 to-red-600",
      glowClassName: "shadow-[0_0_42px_rgba(251,113,133,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("saas")) {
    return createBadgeVisual({
      label: "SaaS",
      shortLabel: "SAAS",
      Icon: Cloud,
      medalGradientClassName: "from-indigo-300 via-violet-400 to-blue-500",
      ribbonGradientClassName: "from-indigo-400 via-violet-500 to-blue-600",
      glowClassName: "shadow-[0_0_42px_rgba(129,140,248,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("b2b")) {
    return createBadgeVisual({
      label: "B2B",
      shortLabel: "B2B",
      Icon: Briefcase,
      medalGradientClassName: "from-slate-300 via-slate-500 to-slate-700",
      ribbonGradientClassName: "from-slate-400 via-slate-600 to-slate-700",
      glowClassName: "shadow-[0_0_38px_rgba(148,163,184,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.28)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("gaming")) {
    return createBadgeVisual({
      label: "Gaming",
      shortLabel: "GAME",
      Icon: Gamepad2,
      medalGradientClassName: "from-amber-300 via-orange-400 to-rose-500",
      ribbonGradientClassName: "from-amber-400 via-orange-500 to-rose-600",
      glowClassName: "shadow-[0_0_42px_rgba(251,146,60,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("social")) {
    return createBadgeVisual({
      label: "Social",
      shortLabel: "SOCIAL",
      Icon: MessageCircle,
      medalGradientClassName: "from-pink-300 via-fuchsia-400 to-rose-500",
      ribbonGradientClassName: "from-pink-400 via-fuchsia-500 to-rose-600",
      glowClassName: "shadow-[0_0_42px_rgba(244,114,182,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("community")) {
    return createBadgeVisual({
      label: "Community",
      shortLabel: "GROUP",
      Icon: Users,
      medalGradientClassName: "from-teal-300 via-emerald-400 to-cyan-500",
      ribbonGradientClassName: "from-teal-400 via-emerald-500 to-cyan-600",
      glowClassName: "shadow-[0_0_42px_rgba(45,212,191,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("branding")) {
    return createBadgeVisual({
      label: "Branding",
      shortLabel: "BRAND",
      Icon: PenTool,
      medalGradientClassName: "from-violet-300 via-purple-400 to-fuchsia-500",
      ribbonGradientClassName: "from-violet-400 via-purple-500 to-fuchsia-600",
      glowClassName: "shadow-[0_0_42px_rgba(192,132,252,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("enterprise")) {
    return createBadgeVisual({
      label: "Enterprise",
      shortLabel: "ENTER",
      Icon: Building2,
      medalGradientClassName: "from-stone-300 via-amber-300 to-orange-400",
      ribbonGradientClassName: "from-stone-400 via-amber-500 to-orange-600",
      glowClassName: "shadow-[0_0_40px_rgba(214,211,209,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("portfolio")) {
    return createBadgeVisual({
      label: "Portfolio",
      shortLabel: "PORT",
      Icon: LayoutGrid,
      medalGradientClassName: "from-violet-300 via-indigo-400 to-blue-500",
      ribbonGradientClassName: "from-violet-400 via-indigo-500 to-blue-600",
      glowClassName: "shadow-[0_0_42px_rgba(139,92,246,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("mobile")) {
    return createBadgeVisual({
      label: "Mobile App",
      shortLabel: "MOBILE",
      Icon: Smartphone,
      medalGradientClassName: "from-sky-300 via-blue-400 to-indigo-500",
      ribbonGradientClassName: "from-sky-400 via-blue-500 to-indigo-600",
      glowClassName: "shadow-[0_0_42px_rgba(34,211,238,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  if (normalizedBadge.includes("web3")) {
    return createBadgeVisual({
      label: "Web3",
      shortLabel: "WEB3",
      Icon: Hexagon,
      medalGradientClassName: "from-emerald-300 via-teal-400 to-cyan-500",
      ribbonGradientClassName: "from-emerald-400 via-teal-500 to-cyan-600",
      glowClassName: "shadow-[0_0_42px_rgba(163,230,53,0.24)]",
      iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
      textClassName: "text-white",
    });
  }

  return createBadgeVisual({
    label: badge?.trim() || DEFAULT_PROJECT_BADGE,
    shortLabel: "BEST",
    Icon: Sparkles,
    medalGradientClassName: "from-sky-300 via-blue-400 to-indigo-500",
    ribbonGradientClassName: "from-sky-400 via-blue-500 to-indigo-600",
    glowClassName: "shadow-[0_0_40px_rgba(34,211,238,0.24)]",
    iconClassName: "text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]",
    textClassName: "text-white",
  });
}

function ProjectFeatureBadge({ badge }: { badge?: string | null }) {
  const badgeVisual = getProjectBadgeVisual(badge);

  if (!badgeVisual) {
    return null;
  }

  const {
    label,
    shortLabel,
    medalGradientClassName,
    ribbonGradientClassName,
    glowClassName,
    textClassName,
  } = badgeVisual;

  return (
    <>
      <div
        className="pointer-events-none relative z-[3] inline-flex select-none"
        title={label}
        aria-label={`${label} featured project badge`}
      >
        <div className="project-medal relative flex h-[72px] w-[62px] items-start justify-center transition duration-300 group-hover:scale-[1.015]">
          <span className={`absolute inset-x-2 top-2 h-[44px] rounded-full blur-md opacity-28 ${glowClassName}`} />
                    <span className={`absolute bottom-[8px] left-[13px] h-[20px] w-[12px] origin-top rotate-[7deg] rounded-b-[4px] [clip-path:polygon(0_0,100%_0,88%_100%,50%_76%,12%_100%)] bg-gradient-to-b ${ribbonGradientClassName} shadow-[0_4px_10px_rgba(15,23,42,0.12)]`} />
          <span className={`absolute bottom-[8px] right-[13px] h-[20px] w-[12px] origin-top -rotate-[7deg] rounded-b-[4px] [clip-path:polygon(0_0,100%_0,88%_100%,50%_76%,12%_100%)] bg-gradient-to-b ${ribbonGradientClassName} shadow-[0_4px_10px_rgba(15,23,42,0.12)]`} />

          <div className={`relative flex h-[48px] w-[48px] flex-col items-center justify-center overflow-hidden rounded-full border border-white/45 bg-gradient-to-br ${medalGradientClassName} px-1 text-center shadow-[0_8px_16px_rgba(15,23,42,0.12)] ring-1 ring-white/25`}>
            <span className="absolute inset-[4px] rounded-full border border-white/50" />
            <span className="absolute inset-[8px] rounded-full border border-white/12" />
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_24%,rgba(255,255,255,0.24),transparent_36%),radial-gradient(circle_at_72%_76%,rgba(255,255,255,0.14),transparent_40%)] opacity-90" />
            <span className="absolute inset-x-3 top-1.5 h-2 rounded-full bg-white/12 blur-sm" />

            <span className="relative z-[1] text-[6px] font-black uppercase tracking-[0.14em] text-white/92">
              Best
            </span>
            <span className={`relative z-[1] mt-0.5 max-w-full text-[8.5px] font-black uppercase leading-none tracking-[0.05em] ${textClassName}`}>
              {shortLabel}
            </span>
            <span className="relative z-[1] mt-1 flex items-center gap-[2px] text-white/95">
              <Star className="h-[6px] w-[6px] fill-current" strokeWidth={2.15} />
              <Star className="h-[6px] w-[6px] fill-current" strokeWidth={2.15} />
              <Star className="h-[6px] w-[6px] fill-current" strokeWidth={2.15} />
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .project-medal {
          animation: projectMedalFloat 6s ease-in-out infinite, projectMedalGlow 4.6s ease-in-out infinite;
          transform-origin: center top;
        }

        :global(.group:hover) .project-medal {
          animation-duration: 4.2s, 3.4s;
        }

        @keyframes projectMedalFloat {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-1.5px) rotate(0.35deg);
          }
        }

        @keyframes projectMedalGlow {
          0%,
          100% {
            filter: saturate(1) brightness(1);
          }
          50% {
            filter: saturate(1.04) brightness(1.02);
          }
        }
      `}</style>
    </>
  );
}
const DEFAULT_PROJECT_BADGE = "Featured";
const FIVE_STAR_BADGE_RATING = 5;

function getProjectBadgeTone(badge?: string | null) {
  const normalized = badge?.trim().toLowerCase();

  if (!normalized) {
    return "border-cyan-400/25 bg-cyan-400/10 text-cyan-100";
  }

  if (normalized.includes("top")) {
    return "border-amber-300/35 bg-amber-300/12 text-amber-100";
  }

  if (normalized.includes("popular")) {
    return "border-fuchsia-300/30 bg-fuchsia-400/12 text-fuchsia-100";
  }

  if (normalized.includes("featured")) {
    return "border-violet-300/30 bg-violet-400/12 text-violet-100";
  }

  return "border-cyan-400/25 bg-cyan-400/10 text-cyan-100";
}

function getProjectBadgeLabel(badge?: string | null) {
  const normalizedBadge = badge?.trim();
  return normalizedBadge ? normalizedBadge : DEFAULT_PROJECT_BADGE;
}

function normalizeProjectRating(rating?: number | null) {
  if (typeof rating !== "number" || Number.isNaN(rating)) {
    return FIVE_STAR_BADGE_RATING;
  }

  return Math.max(0, Math.min(FIVE_STAR_BADGE_RATING, rating));
}

function formatProjectRating(rating: number) {
  return Number.isInteger(rating) ? `${rating.toFixed(0)}.0` : rating.toFixed(1);
}

function getStarFillPercent(rating: number, starIndex: number) {
  const rawFill = (rating - starIndex) * 100;
  return Math.max(0, Math.min(100, rawFill));
}

function ProjectRatingStars({
  rating,
  developmentDate,
}: {
  rating?: number | null;
  developmentDate?: string | null;
}) {
  const normalizedRating = normalizeProjectRating(rating);
  const normalizedDevelopmentDate = developmentDate?.trim();

  return (
    <div
      className="project-rating-badge ml-auto flex shrink-0 flex-col items-end justify-center rounded-[12px] border border-cyan-400/30 px-3.5 py-2 text-right shadow-[0_8px_18px_rgba(15,23,42,0.05)]"
      aria-label={`${formatProjectRating(normalizedRating)} star rating${normalizedDevelopmentDate ? `, built ${normalizedDevelopmentDate}` : ""}`}
    >
      <div className="flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const fillPercent = getStarFillPercent(normalizedRating, index);
          const gradientId = `project-rating-star-gradient-${index}-${Math.round(normalizedRating * 10)}`;
          const fillColor = fillPercent >= 100 ? "#facc15" : fillPercent <= 0 ? "#cbd5e1" : `url(#${gradientId})`;

          return (
            <span
              key={`project-rating-star-${index}`}
              className="inline-flex h-4 w-4 items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                aria-hidden="true"
              >
                {fillPercent > 0 && fillPercent < 100 ? (
                  <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#facc15" />
                      <stop offset={`${fillPercent}%`} stopColor="#facc15" />
                      <stop offset={`${fillPercent}%`} stopColor="#cbd5e1" />
                      <stop offset="100%" stopColor="#cbd5e1" />
                    </linearGradient>
                  </defs>
                ) : null}
                <path
                  d="M12 2.5l2.93 5.94 6.56.95-4.75 4.63 1.12 6.53L12 17.77l-5.86 3.08 1.12-6.53L2.5 9.39l6.56-.95L12 2.5z"
                  fill={fillColor}
                />
              </svg>
            </span>
          );
        })}
      </div>
      <span className="mt-1 whitespace-nowrap text-[11px] font-medium text-slate-500">
        {formatProjectRating(normalizedRating)} / 5{normalizedDevelopmentDate ? ` · ${normalizedDevelopmentDate}` : ""}
      </span>
    </div>
  );
}

type ProjectProfile = {
  label: string;
  audience: string;
  goals: [string, string, string];
  contribution: [string, string, string];
};

function getStableIndex(input: string, size: number) {
  let hash = 0;

  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 31 + input.charCodeAt(index)) >>> 0;
  }

  return size > 0 ? hash % size : 0;
}

function getProjectSearchText(project: Project) {
  return [
    project.title,
    project.description,
    ...(project.tags ?? []),
    ...(project.categories ?? []),
    project.href ?? "",
    project.iosUrl ?? "",
    project.androidUrl ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

function getProjectFilterSearchText(project: Project) {
  const { detailTags, stackTags } = getProjectTagGroups(project);
  const links = getProjectLinks(project);
  const generatedProfile = inferProjectProfile(project);

  return [
    project.title,
    project.description,
    ...(project.categories ?? []),
    ...(project.tags ?? []),
    ...(project.detailTags ?? []),
    ...(project.stackTags ?? []),
    ...detailTags,
    ...stackTags,
    project.href ?? "",
    project.iosUrl ?? "",
    project.androidUrl ?? "",
    project.overview ?? "",
    ...(project.details ?? []),
    ...links.flatMap((link) => [link.label, link.platform ?? "", link.url]),
    generatedProfile.label,
    generatedProfile.audience,
    ...generatedProfile.goals,
    ...generatedProfile.contribution,
    getGeneratedBusinessOverview(project),
    getGeneratedContribution(project),
  ]
    .join(" ")
    .toLowerCase();
}

function matchesProjectKeywordSearch(project: Project, query: string) {
  const normalizedTerms = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (normalizedTerms.length === 0) {
    return true;
  }

  const searchableText = getProjectFilterSearchText(project);
  return normalizedTerms.every((term) => searchableText.includes(term));
}

function getProjectPrimaryCategory(project: Project) {
  return project.categories?.[0] ?? "Business";
}

function getProjectStackSummary(project: Project) {
  const stackTags = getProjectTagGroups(project).stackTags;

  if (stackTags.length >= 3) {
    return `${stackTags[0]}, ${stackTags[1]}, and ${stackTags[2]}`;
  }

  if (stackTags.length === 2) {
    return `${stackTags[0]} and ${stackTags[1]}`;
  }

  if (stackTags.length === 1) {
    return stackTags[0];
  }

  return "the frontend and integration stack";
}

function getRetailProfile(text: string): ProjectProfile {
  if (/(jewel|diamond|watch|chrono)/.test(text)) {
    return {
      label: "luxury commerce experience",
      audience: "shoppers comparing premium jewelry and accessories",
      goals: ["high-trust presentation", "clear product discovery", "confident purchase flow"],
      contribution: ["premium catalog layouts", "mobile shopping flow", "conversion-focused polish"],
    };
  }

  if (/(fashion|boutique|apparel|hair|gymshark)/.test(text)) {
    return {
      label: "fashion retail storefront",
      audience: "style-focused customers browsing fast-moving collections",
      goals: ["merchandising clarity", "smooth category browsing", "mobile-first checkout paths"],
      contribution: ["collection pages", "responsive shopping states", "conversion-oriented refinements"],
    };
  }

  if (/(rug|homeware|living|furniture|organics|snack|fragrance|beauty|cosmetic|baby food|coffee|cannabis|houseplant)/.test(text)) {
    return {
      label: "direct-to-consumer commerce site",
      audience: "customers exploring a branded product catalog online",
      goals: ["strong product storytelling", "frictionless browsing", "higher purchase confidence"],
      contribution: ["storefront UI", "catalog interactions", "launch-ready buying journeys"],
    };
  }

  return {
    label: "e-commerce storefront",
    audience: "online shoppers comparing products and promotions",
    goals: ["discoverability", "frictionless conversion", "brand-led presentation"],
    contribution: ["shopping flow implementation", "responsive UI", "release-ready storefront refinement"],
  };
}

function inferProjectProfile(project: Project): ProjectProfile {
  const text = getProjectSearchText(project);
  const primaryCategory = getProjectPrimaryCategory(project);

  if (/(dao|governance|proposal)/.test(text)) {
    return {
      label: "DAO governance platform",
      audience: "decentralized communities coordinating proposals and decisions",
      goals: ["member participation", "transparent governance", "clear on-chain actions"],
      contribution: ["proposal flows", "wallet-connected interactions", "transaction clarity"],
    };
  }

  if (/(metaverse|webxr|social vr|virtual world|somnium|resonite|imvu|vr platform)/.test(text)) {
    return {
      label: "immersive virtual experience",
      audience: "users exploring shared 3D spaces and digital communities",
      goals: ["real-time presence", "world interaction", "engaging social immersion"],
      contribution: ["interactive frontends", "real-time scene flows", "stable immersive UX"],
    };
  }

  if (/(non-custodial|wallet|crypto payment|payment gateway|self-custody|pumpfun)/.test(text)) {
    return {
      label: "crypto finance product",
      audience: "users managing wallet-based payments and on-chain activity",
      goals: ["secure transaction flow", "reduced user friction", "clear financial actions"],
      contribution: ["wallet journeys", "transaction feedback", "frontend reliability"],
    };
  }

  if (/(launchpad|token launch|boop\.fun)/.test(text)) {
    return {
      label: "token launch platform",
      audience: "teams launching and promoting new crypto assets",
      goals: ["guided onboarding", "launch visibility", "streamlined participation"],
      contribution: ["launch workflows", "Web3 interaction states", "production-ready frontend polish"],
    };
  }

  if (/(nft|collectible)/.test(text)) {
    return {
      label: "digital asset product",
      audience: "communities interacting with NFT collections and tokenized experiences",
      goals: ["collection discovery", "ownership visibility", "simpler Web3 actions"],
      contribution: ["collection interfaces", "mint or wallet flows", "clearer asset interactions"],
    };
  }

  if (/(casino|gambling|bet)/.test(text)) {
    return {
      label: "crypto gaming platform",
      audience: "players moving through wallet-enabled wagering experiences",
      goals: ["fast entry", "clear action states", "trustworthy game flow"],
      contribution: ["betting interfaces", "wallet-triggered actions", "release hardening"],
    };
  }

  if (/(sniper bot|arbitrage bot|trading bot|solana sniper|arbitrage)/.test(text)) {
    return {
      label: "trading automation tool",
      audience: "active traders seeking faster execution and automated strategy support",
      goals: ["execution speed", "signal clarity", "workflow efficiency"],
      contribution: ["bot control panels", "data-driven states", "operational stability"],
    };
  }

  if (/(vps hosting|tradingvps|tradoxvps|low latency|windows server)/.test(text)) {
    return {
      label: "trading infrastructure service",
      audience: "traders who depend on stable low-latency environments",
      goals: ["uptime confidence", "technical credibility", "fast infrastructure access"],
      contribution: ["technical landing pages", "service explanation flows", "deployment-ready UI"],
    };
  }

  if (/(trading platform|10x traders|option premium|d2 trading|trader|broker)/.test(text)) {
    return {
      label: "trader-focused financial platform",
      audience: "users monitoring markets and executing time-sensitive decisions",
      goals: ["fast information access", "execution confidence", "clean performance dashboards"],
      contribution: ["trading interfaces", "data-heavy layouts", "usability refinement under pressure"],
    };
  }

  if (/(healthcare|medical|brace|patient|clinic|talkie\.ai)/.test(text)) {
    return {
      label: "healthcare-oriented digital product",
      audience: "people seeking guidance, support, or health-related recommendations",
      goals: ["trust-first communication", "clear next steps", "low-friction engagement"],
      contribution: ["guided user flows", "sensitive UX copy presentation", "stable production behavior"],
    };
  }

  if (/(customer support|support ticket|ticket routing|intercom|balto|hubspot|help desk)/.test(text)) {
    return {
      label: "support enablement system",
      audience: "teams handling service conversations and customer issues at scale",
      goals: ["faster response handling", "better routing", "consistent support quality"],
      contribution: ["agent-facing workflows", "routing logic surfaces", "operational reliability"],
    };
  }

  if (/(lead generation|crm sync|crm|salesforce|lead)/.test(text)) {
    return {
      label: "sales operations workflow",
      audience: "teams managing lead capture, enrichment, and pipeline follow-up",
      goals: ["clean handoff", "better pipeline visibility", "less manual work"],
      contribution: ["data sync flows", "integration touchpoints", "workflow stabilization"],
    };
  }

  if (/(invoice|payment processing|billing)/.test(text)) {
    return {
      label: "finance operations automation",
      audience: "teams processing invoices, approvals, and payment events",
      goals: ["accuracy", "traceability", "reduced manual effort"],
      contribution: ["workflow implementation", "status handling", "production-ready automation controls"],
    };
  }

  if (/(data migration|etl|pipeline|document processing|ocr|api monitoring|alert system|inventory management|reordering|employee management|onboarding)/.test(text)) {
    return {
      label: "internal operations platform",
      audience: "teams improving back-office workflows and system visibility",
      goals: ["process reliability", "clear system status", "operational efficiency"],
      contribution: ["workflow UIs", "integration points", "day-to-day operational polish"],
    };
  }

  if (/(ai agent|llm|ai leadership|gail|meetwithme|twym|coast|emergent ventures)/.test(text)) {
    return {
      label: "AI-enabled product experience",
      audience: "users interacting with guided conversations, recommendations, or AI workflows",
      goals: ["useful automation", "natural interaction", "clear task completion"],
      contribution: ["assistant-facing UX", "conversation flow implementation", "launch-ready refinement"],
    };
  }

  if (/(real estate|property|estate|construction|architecture|fazwaz|era|stay parker chase|vita architecture|property solutions)/.test(text)) {
    return {
      label: "property-focused digital platform",
      audience: "buyers, renters, or clients evaluating spaces and property services",
      goals: ["listing clarity", "lead capture", "decision-friendly presentation"],
      contribution: ["property browsing UI", "inquiry journeys", "responsive production polish"],
    };
  }

  if (/(trip|travel|road planner|hotel|odyssey|tourism)/.test(text)) {
    return {
      label: "travel planning product",
      audience: "people organizing trips, stays, and destination decisions",
      goals: ["simple trip planning", "clear discovery", "repeat-friendly mobile use"],
      contribution: ["planning flows", "mobile interaction design", "high-clarity booking paths"],
    };
  }

  if (/(delivery|courier|grocery delivery|logistics)/.test(text)) {
    return {
      label: "delivery operations app",
      audience: "customers or operators tracking orders and fulfillment status",
      goals: ["real-time visibility", "fast dispatch flow", "operational clarity"],
      contribution: ["tracking interfaces", "status-heavy UI states", "mobile-ready release quality"],
    };
  }

  if (/(fitness tracking|sports tracker|energym|run|bike|hike|workout)/.test(text)) {
    return {
      label: "fitness and activity product",
      audience: "users tracking habits, workouts, and performance progress",
      goals: ["motivation", "progress visibility", "easy repeat engagement"],
      contribution: ["tracking dashboards", "mobile activity flows", "performance-focused polish"],
    };
  }

  if (/(marketplace|buy and sell|classified)/.test(text)) {
    return {
      label: "peer-to-peer marketplace",
      audience: "buyers and sellers managing listings, search, and direct interest",
      goals: ["trust-building discovery", "fast search", "frictionless listing flow"],
      contribution: ["search and filter UI", "listing interactions", "responsive launch refinement"],
    };
  }

  if (/(voice chat|live streaming|live video|video productions|bigo|sugo|whatsub|streaming)/.test(text)) {
    return {
      label: "audience engagement platform",
      audience: "users creating, sharing, or joining live and social content experiences",
      goals: ["retention", "community activity", "smooth real-time interaction"],
      contribution: ["engagement surfaces", "content navigation", "frontend behavior tuning"],
    };
  }

  if (/(8 ball pool|chess\.com|game)/.test(text)) {
    return {
      label: "consumer gaming experience",
      audience: "players returning frequently for competitive or social gameplay",
      goals: ["session ease", "clear progression", "strong repeat engagement"],
      contribution: ["game-adjacent UI", "responsive interaction states", "high-clarity frontend delivery"],
    };
  }

  if (primaryCategory === "Automation") {
    return {
      label: "automation workflow",
      audience: "teams replacing repetitive manual steps with connected processes",
      goals: ["efficiency", "error reduction", "better operational visibility"],
      contribution: ["workflow implementation", "system integration", "production-ready controls"],
    };
  }

  if (primaryCategory === "Mobile") {
    return {
      label: "mobile-first product",
      audience: "users expecting fast, intuitive experiences on the go",
      goals: ["speed", "clarity", "repeat engagement"],
      contribution: ["mobile UX delivery", "interaction refinement", "store-ready frontend quality"],
    };
  }

  if (primaryCategory === "E-commerce") {
    return getRetailProfile(text);
  }

  if (primaryCategory === "AI") {
    return {
      label: "AI-driven application",
      audience: "users relying on guided prompts, recommendations, and task support",
      goals: ["practical automation", "clear task flow", "trust in the output"],
      contribution: ["AI product UX", "frontend implementation", "production stabilization"],
    };
  }

  if (primaryCategory === "Finance") {
    return {
      label: "financial product",
      audience: "users navigating high-value decisions and transaction-heavy workflows",
      goals: ["clarity", "speed", "confidence in each step"],
      contribution: ["flow simplification", "frontend delivery", "launch-ready stabilization"],
    };
  }

  if (primaryCategory === "Real Estate") {
    return {
      label: "property services site",
      audience: "clients evaluating spaces, listings, or construction-related offerings",
      goals: ["credibility", "lead capture", "clear service communication"],
      contribution: ["marketing pages", "responsive frontend work", "user-journey refinement"],
    };
  }

  if (primaryCategory === "Portfolio") {
    return {
      label: "brand presentation site",
      audience: "visitors evaluating services, case studies, and credibility",
      goals: ["clear positioning", "strong first impression", "easy next-step conversion"],
      contribution: ["visual implementation", "content structure", "polished launch delivery"],
    };
  }

  return {
    label: "digital business platform",
    audience: "users expecting a clear and trustworthy online experience",
    goals: ["usability", "performance", "business-focused outcomes"],
    contribution: ["frontend implementation", "flow refinement", "release readiness"],
  };
}

function isReferenceEntry(project: Project) {
  return project.entryType === "theme" || project.entryType === "reference" || project.recommended === true;
}

function getGeneratedBusinessOverview(project: Project) {
  if (isReferenceEntry(project)) {
    return `${project.title} is included as a recommended reference entry rather than shipped client work. It is kept here to study structure, interaction patterns, and reusable visual decisions that can inform future builds.`;
  }

  const profile = inferProjectProfile(project);
  const variant = getStableIndex(`${project.title}-${project.href ?? project.description}-overview`, 6);

  switch (variant) {
    case 0:
      return `${project.title} is a ${profile.label} built for ${profile.audience}, with emphasis on ${profile.goals[0]}, ${profile.goals[1]}, and ${profile.goals[2]}.`;
    case 1:
      return `Built for ${profile.audience}, ${project.title} focuses on ${profile.goals[0]}, ${profile.goals[1]}, and ${profile.goals[2]} to create a more effective ${profile.label}.`;
    case 2:
      return `${project.title} supports ${profile.audience} through a ${profile.label} that prioritizes ${profile.goals[0]}, ${profile.goals[1]}, and ${profile.goals[2]}.`;
    case 3:
      return `This project positions itself as a ${profile.label} for ${profile.audience}, combining ${profile.goals[0]}, ${profile.goals[1]}, and ${profile.goals[2]} in one focused experience.`;
    case 4:
      return `${project.title} serves ${profile.audience} with a ${profile.label} shaped around ${profile.goals[0]}, ${profile.goals[1]}, and ${profile.goals[2]}.`;
    default:
      return `The product was designed as a ${profile.label} for ${profile.audience}, where ${profile.goals[0]}, ${profile.goals[1]}, and ${profile.goals[2]} define the core user journey.`;
  }
}

function getGeneratedContribution(project: Project) {
  if (isReferenceEntry(project)) {
    return `I did not ship ${project.title} as client work. I keep it as a curated inspiration source for layout choices, navigation patterns, and implementation ideas that can be translated into original production work later.`;
  }

  const profile = inferProjectProfile(project);
  const stackSummary = getProjectStackSummary(project);
  const variant = getStableIndex(`${project.title}-${project.href ?? project.description}-contribution`, 6);

  switch (variant) {
    case 0:
      return `Handled implementation across the interface layer, with a focus on ${profile.contribution[0]}, ${profile.contribution[1]}, and ${profile.contribution[2]} using ${stackSummary}.`;
    case 1:
      return `Led hands-on frontend work around ${profile.contribution[0]}, ${profile.contribution[1]}, and ${profile.contribution[2]}, helping turn ${stackSummary} into a smoother production experience.`;
    case 2:
      return `Contributed across UI delivery and launch hardening, especially for ${profile.contribution[0]}, ${profile.contribution[1]}, and ${profile.contribution[2]}, while working with ${stackSummary}.`;
    case 3:
      return `Owned key parts of the product implementation, translating requirements into stable flows for ${profile.contribution[0]}, ${profile.contribution[1]}, and ${profile.contribution[2]}.`;
    case 4:
      return `Worked across frontend architecture and user-facing refinement, improving ${profile.contribution[0]}, ${profile.contribution[1]}, and ${profile.contribution[2]} with production-ready detail.`;
    default:
      return `Built and polished important product surfaces tied to ${profile.contribution[0]}, ${profile.contribution[1]}, and ${profile.contribution[2]}, keeping the release dependable and user-friendly.`;
  }
}

function getCategoryPillClass(active: boolean) {
  return active
    ? "inline-flex items-center rounded-[10px] border border-white/18 bg-[linear-gradient(180deg,rgba(248,249,251,0.96),rgba(228,231,236,0.92))] px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-[0_10px_22px_rgba(0,0,0,0.16)] transition-all duration-300"
    : "inline-flex items-center rounded-[10px] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.025))] px-5 py-2.5 text-sm font-medium text-white/88 shadow-[0_8px_18px_rgba(0,0,0,0.10)] transition-all duration-300 hover:border-white/22 hover:bg-white/[0.08] hover:text-white";
}

function getViewToggleButtonClass(active: boolean) {
  return active
    ? "border-cyan-300/55 bg-cyan-400/16 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.05)]"
    : "border-transparent bg-transparent text-white/65 hover:border-white/10 hover:bg-white/[0.04] hover:text-white";
}

type ProjectCardViewProps = {
  project: Project;
  onOpen: () => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  expandedDetailTags: Record<string, boolean>;
  expandedStackTags: Record<string, boolean>;
  setExpandedDetailTags: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  setExpandedStackTags: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
};

function ProjectGridCard({
  project,
  onOpen,
  onKeyDown,
  expandedDetailTags,
  expandedStackTags,
  setExpandedDetailTags,
  setExpandedStackTags,
}: ProjectCardViewProps) {
  const { detailTags, stackTags } = getProjectTagGroups(project);
  const links = getProjectLinks(project);
  const primaryLink = links[0];
  const projectCardKey = `${project.title}-${project.image}`;
  const areStackTagsExpanded = !!expandedStackTags[projectCardKey];
  const visibleStackTags = areStackTagsExpanded ? stackTags : stackTags.slice(0, 3);
  const hiddenStackTagCount = Math.max(stackTags.length - 3, 0);
  const areDetailTagsExpanded = !!expandedDetailTags[projectCardKey];
  const visibleDetailTags = areDetailTagsExpanded ? detailTags : detailTags.slice(0, 2);
  const hiddenDetailTagCount = Math.max(detailTags.length - 2, 0);
  const projectCategories = project.categories?.length ? project.categories : ["Project"];
  const projectRating = normalizeProjectRating(project.rating);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      data-cursor="interactive"
      aria-label={`Open ${project.title} details`}
      className="block h-full cursor-pointer outline-none"
    >
      <SpotlightCard className="group h-full overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.02))] p-0 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/35 focus-within:border-cyan-400/35">
        <div className="border-b border-white/10 p-4">
          <div className="mb-5 flex min-h-[54px] items-start justify-between gap-4">
            <div className="flex flex-wrap gap-2 pr-3">
              {projectCategories.map((category) => (
                <span
                  key={`${project.title}-category-${category}`}
                  className="inline-flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200"
                >
                  {category}
                </span>
              ))}
            </div>

            <div className="shrink-0 self-start">
              <ProjectRatingStars rating={projectRating} developmentDate={getProjectDevelopmentDate(project)} />
            </div>
          </div>

          <div className="relative pt-1">
            {project.badge ? (
              <div className="pointer-events-none absolute right-3 top-3 z-[4] origin-top-right">
                <ProjectFeatureBadge badge={project.badge} />
              </div>
            ) : null}

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#09111f]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                className="object-contain object-center p-2 transition-transform duration-500 group-hover:scale-[1.01]"
              />
            </div>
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
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                  Live URL
                </p>
                <p className="mt-1 truncate text-sm font-medium text-white/90">
                  {getDisplayUrl(primaryLink.url)}
                </p>
              </div>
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
                    className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                  >
                    {tag}
                  </span>
                ))}

                {!areStackTagsExpanded && hiddenStackTagCount > 0 ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setExpandedStackTags((current) => ({
                        ...current,
                        [projectCardKey]: true,
                      }));
                    }}
                    onKeyDown={(event) => {
                      event.stopPropagation();
                    }}
                    data-cursor="interactive"
                    className="rounded-lg border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/78 transition duration-300 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-white"
                    aria-label={`Show ${hiddenStackTagCount} more core stack items for ${project.title}`}
                  >
                    +{hiddenStackTagCount} more
                  </button>
                ) : null}

                {areStackTagsExpanded && stackTags.length > 2 ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setExpandedStackTags((current) => ({
                        ...current,
                        [projectCardKey]: false,
                      }));
                    }}
                    onKeyDown={(event) => {
                      event.stopPropagation();
                    }}
                    data-cursor="interactive"
                    className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/60 transition duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                    aria-label={`Show fewer core stack items for ${project.title}`}
                  >
                    Show less
                  </button>
                ) : null}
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

                {!areDetailTagsExpanded && hiddenDetailTagCount > 0 ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setExpandedDetailTags((current) => ({
                        ...current,
                        [projectCardKey]: true,
                      }));
                    }}
                    onKeyDown={(event) => {
                      event.stopPropagation();
                    }}
                    data-cursor="interactive"
                    className="rounded-lg border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/78 transition duration-300 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-white"
                    aria-label={`Show ${hiddenDetailTagCount} more subcategories for ${project.title}`}
                  >
                    +{hiddenDetailTagCount} more
                  </button>
                ) : null}

                {areDetailTagsExpanded && detailTags.length > 2 ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      setExpandedDetailTags((current) => ({
                        ...current,
                        [projectCardKey]: false,
                      }));
                    }}
                    onKeyDown={(event) => {
                      event.stopPropagation();
                    }}
                    data-cursor="interactive"
                    className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/60 transition duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                    aria-label={`Show fewer subcategories for ${project.title}`}
                  >
                    Show less
                  </button>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </SpotlightCard>
    </div>
  );
}


function ProjectImageCard({
  project,
  onOpen,
  onKeyDown,
}: Pick<ProjectCardViewProps, "project" | "onOpen" | "onKeyDown">) {
  const projectCategories = project.categories?.length ? project.categories : ["Project"];
  const primaryCategory = projectCategories[0];
  const projectRating = normalizeProjectRating(project.rating);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      data-cursor="interactive"
      aria-label={`Open ${project.title} details`}
      className="block h-full cursor-pointer outline-none"
    >
      <SpotlightCard className="group h-full overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.02))] p-0 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/35 focus-within:border-cyan-400/35">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4">
          <span className="inline-flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200">
            {primaryCategory}
          </span>
          <div className="shrink-0 scale-[0.94] origin-right">
            <ProjectRatingStars rating={projectRating} developmentDate={getProjectDevelopmentDate(project)} />
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#09111f]">
          {project.badge ? (
            <div className="pointer-events-none absolute right-3 top-3 z-[4] origin-top-right scale-[0.9]">
              <ProjectFeatureBadge badge={project.badge} />
            </div>
          ) : null}

          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain object-center p-3 transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </SpotlightCard>
    </div>
  );
}

function ProjectListCard({
  project,
  onOpen,
  onKeyDown,
  expandedDetailTags,
  expandedStackTags,
  setExpandedDetailTags,
  setExpandedStackTags,
}: ProjectCardViewProps) {
  const { detailTags, stackTags } = getProjectTagGroups(project);
  const links = getProjectLinks(project);
  const primaryLink = links[0];
  const projectCardKey = `${project.title}-${project.image}`;
  const areStackTagsExpanded = !!expandedStackTags[projectCardKey];
  const visibleStackTags = areStackTagsExpanded ? stackTags : stackTags.slice(0, 3);
  const hiddenStackTagCount = Math.max(stackTags.length - 3, 0);
  const areDetailTagsExpanded = !!expandedDetailTags[projectCardKey];
  const visibleDetailTags = areDetailTagsExpanded ? detailTags : detailTags.slice(0, 3);
  const hiddenDetailTagCount = Math.max(detailTags.length - 3, 0);
  const projectCategories = project.categories?.length ? project.categories : ["Project"];
  const projectRating = normalizeProjectRating(project.rating);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={onKeyDown}
      data-cursor="interactive"
      aria-label={`Open ${project.title} details`}
      className="block cursor-pointer outline-none"
    >
      <SpotlightCard className="group overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.018))] p-0 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/35 focus-within:border-cyan-400/35">
        <div className="flex flex-col md:flex-row">
          <div className="border-b border-white/10 p-4 md:w-[280px] md:shrink-0 md:border-b-0 md:border-r">
            <div className="mb-5 flex min-h-[46px] flex-wrap gap-2">
              {projectCategories.map((category) => (
                <span
                  key={`${project.title}-list-category-${category}`}
                  className="inline-flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200"
                >
                  {category}
                </span>
              ))}
            </div>

            <div className="relative pt-1">
              {project.badge ? (
                <div className="pointer-events-none absolute right-2 -top-4 z-[3] scale-[0.92] origin-top-right">
                  <ProjectFeatureBadge badge={project.badge} />
                </div>
              ) : null}

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#09111f]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 280px"
                  className="object-contain object-center p-2 transition-transform duration-500 group-hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-5 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0 space-y-3">
                <h3 className="text-[1.25rem] font-semibold leading-tight text-white md:text-[1.45rem]">
                  {project.title}
                </h3>
                <p className="line-clamp-3 max-w-3xl text-sm leading-7 text-white/68">
                  {project.description}
                </p>
              </div>

              <ProjectRatingStars rating={projectRating} developmentDate={getProjectDevelopmentDate(project)} />
            </div>

            <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(260px,0.85fr)]">
              <div className="grid gap-4 lg:grid-cols-2">
                {primaryLink ? (
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40">
                      Live URL
                    </p>
                    <p className="mt-1 truncate text-sm font-medium text-white/90">
                      {getDisplayUrl(primaryLink.url)}
                    </p>
                  </div>
                ) : null}

                {visibleStackTags.length > 0 ? (
                  <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/38">
                      Core stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {visibleStackTags.map((tag) => (
                        <span
                          key={`${project.title}-list-stack-${tag}`}
                          className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                        >
                          {tag}
                        </span>
                      ))}
                      {!areStackTagsExpanded && hiddenStackTagCount > 0 ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            setExpandedStackTags((current) => ({
                              ...current,
                              [projectCardKey]: true,
                            }));
                          }}
                          onKeyDown={(event) => {
                            event.stopPropagation();
                          }}
                          data-cursor="interactive"
                          className="rounded-lg border border-white/12 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/78 transition duration-300 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-white"
                          aria-label={`Show ${hiddenStackTagCount} more core stack items for ${project.title}`}
                        >
                          +{hiddenStackTagCount} more
                        </button>
                      ) : null}

                      {areStackTagsExpanded && stackTags.length > 3 ? (
                        <button
                          type="button"
                          onClick={(event) => {
                            event.preventDefault();
                            event.stopPropagation();
                            setExpandedStackTags((current) => ({
                              ...current,
                              [projectCardKey]: false,
                            }));
                          }}
                          onKeyDown={(event) => {
                            event.stopPropagation();
                          }}
                          data-cursor="interactive"
                          className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/60 transition duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                          aria-label={`Show fewer core stack items for ${project.title}`}
                        >
                          Show less
                        </button>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>

              {visibleDetailTags.length > 0 ? (
                <div className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/38">
                    Subcategories
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {visibleDetailTags.map((tag) => (
                      <span
                        key={`${project.title}-list-detail-${tag}`}
                        className="rounded-lg border border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}

                    {!areDetailTagsExpanded && hiddenDetailTagCount > 0 ? (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          setExpandedDetailTags((current) => ({
                            ...current,
                            [projectCardKey]: true,
                          }));
                        }}
                        onKeyDown={(event) => {
                          event.stopPropagation();
                        }}
                        data-cursor="interactive"
                        className="rounded-lg border border-white/25 bg-white/[0.02] px-3 py-1 text-xs font-semibold text-white/90 transition duration-300 hover:border-cyan-300/45 hover:bg-cyan-400/10 hover:text-white"
                        aria-label={`Show ${hiddenDetailTagCount} more subcategories for ${project.title}`}
                      >
                        +{hiddenDetailTagCount} more
                      </button>
                    ) : null}

                    {areDetailTagsExpanded && detailTags.length > 3 ? (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          setExpandedDetailTags((current) => ({
                            ...current,
                            [projectCardKey]: false,
                          }));
                        }}
                        onKeyDown={(event) => {
                          event.stopPropagation();
                        }}
                        data-cursor="interactive"
                        className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/60 transition duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                        aria-label={`Show fewer subcategories for ${project.title}`}
                      >
                        Show less
                      </button>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const categoryDefinitions = useMemo(
    () => buildProjectCategoryDefinitions(content.projectCategories),
    [content.projectCategories],
  );
  const shippedProjectCount = useMemo(
    () => content.projects.filter((project) => !isReferenceEntry(project)).length,
    [content.projects],
  );
  const referenceProjectCount = content.projects.length - shippedProjectCount;

  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(DEFAULT_PROJECT_CATEGORY_ID);
  const [selectedStackFilters, setSelectedStackFilters] = useState<string[]>([]);
  const [projectSearch, setProjectSearch] = useState("");
  const [projectSort, setProjectSort] = useState<ProjectSortOption>("latest");
  const [projectView, setProjectView] = useState<ProjectViewMode>("cards");
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const [isCoreStackMenuOpen, setIsCoreStackMenuOpen] = useState(false);
  const categoryRailRef = useRef<HTMLDivElement | null>(null);
  const categoryCarouselRef = useRef<HTMLDivElement | null>(null);
  const sortMenuRef = useRef<HTMLDivElement | null>(null);
  const [categorySnapPoints, setCategorySnapPoints] = useState<number[]>([0]);
  const [activeCategorySlide, setActiveCategorySlide] = useState(0);
  const [visibleCountByView, setVisibleCountByView] = useState<Record<ProjectViewMode, number>>(() => ({
    cards: getInitialVisibleCount("cards"),
    image: getInitialVisibleCount("image"),
    list: getInitialVisibleCount("list"),
  }));
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedDetailTags, setExpandedDetailTags] = useState<Record<string, boolean>>({});
  const [expandedStackTags, setExpandedStackTags] = useState<Record<string, boolean>>({});

  const availableStackTags = useMemo(() => {
    const tags = new Set<string>();

    content.projects.forEach((project) => {
      getProjectTagGroups(project).stackTags.forEach((tag) => tags.add(tag));
    });

    return ["All core stacks", ...Array.from(tags).sort((a, b) => a.localeCompare(b))];
  }, [content.projects]);

  useEffect(() => {
    const rail = categoryRailRef.current;
    const track = categoryCarouselRef.current;
    if (!rail || !track) return;

    const updateCategoryCarousel = () => {
      const items = Array.from(track.children) as HTMLElement[];
      const maxTranslate = Math.max(0, track.scrollWidth - rail.clientWidth);

      if (items.length === 0) {
        setCategorySnapPoints([0]);
        setActiveCategorySlide(0);
        return;
      }

      const snapPoints = Array.from(
        new Set(
          items.map((item) => Math.min(item.offsetLeft, maxTranslate)).map((value) => Math.round(value)),
        ),
      ).sort((a, b) => a - b);

      const normalizedSnapPoints = snapPoints.length > 0 ? snapPoints : [0];
      setCategorySnapPoints(normalizedSnapPoints);
      setActiveCategorySlide((current) => Math.min(current, Math.max(0, normalizedSnapPoints.length - 1)));
    };

    updateCategoryCarousel();
    window.addEventListener("resize", updateCategoryCarousel);

    return () => {
      window.removeEventListener("resize", updateCategoryCarousel);
    };
  }, [categoryDefinitions.length]);

  const scrollCategoryRail = (direction: "left" | "right") => {
    setActiveCategorySlide((current) => {
      if (direction === "right") {
        return Math.min(current + 1, Math.max(0, categorySnapPoints.length - 1));
      }

      return Math.max(current - 1, 0);
    });
  };


  const activeCategoryIndex = useMemo(
    () => categoryDefinitions.findIndex((category) => category.id === activeCategory),
    [activeCategory, categoryDefinitions],
  );

  useEffect(() => {
    const rail = categoryRailRef.current;
    const track = categoryCarouselRef.current;
    if (!rail || !track || activeCategoryIndex < 0) return;

    const items = Array.from(track.children) as HTMLElement[];
    const activeItem = items[activeCategoryIndex];
    if (!activeItem) return;

    const maxTranslate = Math.max(0, track.scrollWidth - rail.clientWidth);
    const targetOffset = Math.min(activeItem.offsetLeft, maxTranslate);

    const closestSnapIndex = categorySnapPoints.reduce((closestIndex, snapPoint, index) => {
      const currentDistance = Math.abs(snapPoint - targetOffset);
      const closestDistance = Math.abs(categorySnapPoints[closestIndex] - targetOffset);
      return currentDistance < closestDistance ? index : closestIndex;
    }, 0);

    setActiveCategorySlide(closestSnapIndex);
  }, [activeCategory, activeCategoryIndex, categorySnapPoints]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = projectSearch.trim().toLowerCase();

    return content.projects.filter((project) => {
      const { stackTags } = getProjectTagGroups(project);

      const projectCategoryIds = resolveProjectCategoryIds(project.categories, categoryDefinitions);

      const matchesCategory =
        activeCategory === DEFAULT_PROJECT_CATEGORY_ID || projectCategoryIds.includes(activeCategory);

      const matchesSelectedStack =
        selectedStackFilters.length === 0 ||
        selectedStackFilters.some((selectedTag) => stackTags.includes(selectedTag));

      const matchesSearch = matchesProjectKeywordSearch(project, normalizedQuery);

      return matchesCategory && matchesSelectedStack && matchesSearch;
    });
  }, [activeCategory, categoryDefinitions, content.projects, projectSearch, selectedStackFilters]);

  const sortedProjects = useMemo(
    () => sortProjects(filteredProjects, projectSort),
    [filteredProjects, projectSort],
  );

  useEffect(() => {
    setVisibleCountByView({
      cards: getInitialVisibleCount("cards"),
      image: getInitialVisibleCount("image"),
      list: getInitialVisibleCount("list"),
    });
    setExpandedDetailTags({});
    setExpandedStackTags({});
  }, [activeCategory, selectedStackFilters, projectSearch, projectSort]);

  useEffect(() => {
    function handleSortMenuPointerDown(event: MouseEvent) {
      if (!sortMenuRef.current?.contains(event.target as Node)) {
        setIsSortMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleSortMenuPointerDown);
    return () => document.removeEventListener("mousedown", handleSortMenuPointerDown);
  }, []);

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

  const visibleCount = visibleCountByView[projectView] ?? getInitialVisibleCount(projectView);
  const visibleProjects = sortedProjects.slice(0, visibleCount);
  const remainingProjects = Math.max(sortedProjects.length - visibleProjects.length, 0);
  const hasMoreProjects = remainingProjects > 0;

  const modalProject = selectedProject as ExtendedProject | null;
  const modalLinks = modalProject ? getProjectLinks(modalProject) : [];
  const modalIsReferenceEntry = modalProject ? isReferenceEntry(modalProject) : false;
  const modalOverviewLabel = modalIsReferenceEntry ? "Reference summary" : "Business overview";
  const modalContributionLabel = modalIsReferenceEntry ? "Why I saved it" : "Development contribution";
  const modalTags = modalProject
    ? getProjectTagGroups(modalProject)
    : { stackTags: [], detailTags: [] };
  const modalIosLink = modalLinks.find((link) => link.platform === "iOS");
  const modalAndroidLink = modalLinks.find((link) => link.platform === "Android");
  const modalOtherLinks = modalLinks.filter(
    (link) => link.platform !== "iOS" && link.platform !== "Android",
  );
  const modalIsMobileProject = !!modalProject?.categories.includes("Mobile");

  return (
    <>
      <section
        id="projects"
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-visible bg-[var(--bgColor)]"
      >
        <div className="absolute inset-0 bg-[url('/stars.svg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-pink-900/10" />

        <div className="constrained-width relative z-20 flex w-full flex-col overflow-visible px-4 py-20">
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
                <span className="text-white">{shippedProjectCount}+</span> shipped projects
                {referenceProjectCount > 0 ? (
                  <span className="mt-1 block text-xs text-white/42">
                    + {referenceProjectCount} theme/reference entries
                  </span>
                ) : null}
              </div>
            </Reveal>

            <Reveal className="relative w-full" delay={0.08}>
              <div className="relative px-14 py-1">
                <button
                  type="button"
                  onClick={() => scrollCategoryRail("left")}
                  data-cursor="interactive"
                  aria-label="Previous category"
                  disabled={activeCategorySlide <= 0}
                  className="absolute left-0 top-1/2 z-[5] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-[linear-gradient(180deg,rgba(24,29,38,0.98),rgba(12,16,24,0.98))] text-white shadow-[0_14px_30px_rgba(0,0,0,0.24)] transition duration-300 hover:border-white/28 hover:bg-[linear-gradient(180deg,rgba(36,41,50,0.98),rgba(18,22,30,0.98))] hover:text-white disabled:cursor-default disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div
                  ref={categoryRailRef}
                  className="w-full overflow-hidden"
                >
                  <div
                    ref={categoryCarouselRef}
                    className="inline-flex min-w-full gap-3 transition-transform duration-500 ease-out will-change-transform"
                    style={{ transform: `translate3d(-${categorySnapPoints[activeCategorySlide] ?? 0}px, 0, 0)` }}
                  >
                    {categoryDefinitions.map((category) => {
                      const active = activeCategory === category.id;

                      return (
                        <Magnetic key={category.id} className="inline-flex shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveCategory(category.id)}
                            data-cursor="interactive"
                            className={getCategoryPillClass(active)}
                          >
                            {category.label}
                          </button>
                        </Magnetic>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => scrollCategoryRail("right")}
                  data-cursor="interactive"
                  aria-label="Next category"
                  disabled={activeCategorySlide >= categorySnapPoints.length - 1}
                  className="absolute right-0 top-1/2 z-[5] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/18 bg-[linear-gradient(180deg,rgba(24,29,38,0.98),rgba(12,16,24,0.98))] text-white shadow-[0_14px_30px_rgba(0,0,0,0.24)] transition duration-300 hover:border-white/28 hover:bg-[linear-gradient(180deg,rgba(36,41,50,0.98),rgba(18,22,30,0.98))] hover:text-white disabled:cursor-default disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>

            <Reveal className="relative z-[320] w-full" delay={0.12}>
              <div
                className="overflow-visible rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))] p-4 shadow-[0_18px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl md:p-5 lg:p-6"
              >
                <div className="grid gap-4 xl:grid-cols-[minmax(280px,340px)_minmax(0,1fr)] xl:items-stretch">
                  <div>
                    <FilterSelect
                      label="Core stack"
                      values={selectedStackFilters}
                      onValuesChange={setSelectedStackFilters}
                      onOpenChange={(open) => {
                        setIsCoreStackMenuOpen(open);
                        if (open) setIsSortMenuOpen(false);
                      }}
                      options={availableStackTags}
                      searchable
                      multiple
                      allOptionValue="All core stacks"
                      searchPlaceholder="Type to search core stacks..."
                    />
                  </div>

                  <div className="flex h-full flex-col gap-4">
                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                      <label className="flex flex-col gap-2 text-sm text-white/70">
                        <span className="text-sm font-semibold text-white/92">
                          Search projects
                        </span>
                        <div className="group flex h-[56px] items-center gap-3 rounded-lg border border-cyan-400/30 bg-[linear-gradient(180deg,rgba(8,15,29,0.96),rgba(6,10,20,0.92))] px-4 shadow-[0_0_0_1px_rgba(34,211,238,0.04),0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 focus-within:border-cyan-300/60">
                          <Search className="h-4 w-4 shrink-0 text-white/35 transition duration-300 group-focus-within:text-cyan-300" />
                          <input
                            value={projectSearch}
                            onChange={(event) => setProjectSearch(event.target.value)}
                            placeholder="Search React, Shopify, automation..."
                            className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35 "
                          />
                        </div>
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory(DEFAULT_PROJECT_CATEGORY_ID);
                          setSelectedStackFilters([]);
                          setProjectSearch("");
                          setProjectSort("latest");
                          setIsCoreStackMenuOpen(false);
                          setIsSortMenuOpen(false);
                        }}
                        className="flex h-[56px] items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/12 px-5 text-sm font-semibold text-cyan-200 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/18 hover:text-white"
                      >
                        Reset filters
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>


            <div className="relative z-[130] flex w-full flex-col gap-3 sm:-mt-1 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-h-[28px] text-base font-semibold tracking-[0.01em] text-white/92 sm:text-lg">
                {sortedProjects.length} suitable {sortedProjects.length === 1 ? "project" : "projects"}
              </div>

              <div className="flex flex-wrap items-start gap-3 self-start sm:ml-auto">
                <div className="relative z-[240] self-start" ref={sortMenuRef}>
                  <div className="inline-flex items-center gap-3 rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(12,20,38,0.92),rgba(8,13,26,0.96))] px-3 py-3 shadow-[0_0_0_1px_rgba(34,211,238,0.03),0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                    <span className="shrink-0 text-sm font-semibold text-white/88">Sort by</span>
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setIsSortMenuOpen((current) => {
                          const next = !current;
                          if (next) setIsCoreStackMenuOpen(false);
                          return next;
                        });
                      }}
                      className="flex min-w-[148px] items-center justify-between gap-3 rounded-lg border border-cyan-400/45 bg-[linear-gradient(180deg,rgba(6,18,36,0.98),rgba(4,11,23,0.98))] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_0_1px_rgba(34,211,238,0.05)] transition duration-300 hover:border-cyan-300/60 hover:text-cyan-50"
                      aria-haspopup="listbox"
                      aria-expanded={isSortMenuOpen}
                    >
                      <span>{PROJECT_SORT_OPTIONS.find((option) => option.value === projectSort)?.label ?? "Latest"}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 transition duration-300 ${isSortMenuOpen ? "rotate-180 text-cyan-200" : "text-white/70"}`} />
                    </button>
                  </div>

                  {isSortMenuOpen ? (
                    <div className="absolute right-0 top-[calc(100%+8px)] z-[320] w-[170px] overflow-hidden rounded-lg border border-cyan-400/35 bg-[linear-gradient(180deg,rgba(9,18,36,0.98),rgba(6,12,24,0.98))] p-1 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                      <div className="flex flex-col gap-0.5">
                        {PROJECT_SORT_OPTIONS.map((option) => {
                          const isSelected = option.value === projectSort;

                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation();
                                setProjectSort(option.value);
                                setIsSortMenuOpen(false);
                              }}
                              className={`flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition duration-200 ${
                                isSelected
                                  ? "border border-cyan-300/55 bg-cyan-400/18 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.06)]"
                                  : "border border-transparent text-white/88 hover:bg-white/[0.05] hover:text-white"
                              }`}
                              role="option"
                              aria-selected={isSelected}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>

                <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(12,20,38,0.92),rgba(8,13,26,0.96))] px-2 py-2 shadow-[0_0_0_1px_rgba(34,211,238,0.03),0_18px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                  <span className="px-2 text-sm font-semibold text-white/88">View</span>
                  <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-black/15 p-1">
                    <button
                      type="button"
                      onClick={() => setProjectView("cards")}
                      aria-label="Show project cards view"
                      aria-pressed={projectView === "cards"}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition duration-300 ${getViewToggleButtonClass(projectView === "cards")}`}
                    >
                      <LayoutGrid className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectView("list")}
                      aria-label="Show project list view"
                      aria-pressed={projectView === "list"}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition duration-300 ${getViewToggleButtonClass(projectView === "list")}`}
                    >
                      <Rows3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProjectView("image")}
                      aria-label="Show project image-only view"
                      aria-pressed={projectView === "image"}
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition duration-300 ${getViewToggleButtonClass(projectView === "image")}`}
                    >
                      <ImageIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>


            {sortedProjects.length === 0 ? (
              <Reveal className="w-full" delay={0.16}>
                <div className="w-full rounded-lg border border-dashed border-white/10 bg-white/[0.04] px-6 py-14 text-center backdrop-blur-md">
                  <p className="text-lg font-semibold text-white">No projects match the current filters.</p>
                  <p className="mt-3 text-sm text-white/60">
                    Try another keyword, adjust the selected core stacks, or reset the filters.
                  </p>
                </div>
              </Reveal>
            ) : (
              <>
                {projectView === "list" ? (
                  <div className="relative z-10 mt-1 flex w-full flex-col gap-4">
                    {visibleProjects.map((project, index) => {
                      const openProject = () => setSelectedProject(project);
                      const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          openProject();
                        }
                      };

                      return (
                        <Reveal
                          key={`list-${activeCategory}-${selectedStackFilters.join("|")}-${project.title}-${project.image}`}
                          delay={Math.min(index * 0.04, 0.2)}
                        >
                          <ProjectListCard
                            project={project}
                            onOpen={openProject}
                            onKeyDown={handleCardKeyDown}
                            expandedDetailTags={expandedDetailTags}
                            expandedStackTags={expandedStackTags}
                            setExpandedDetailTags={setExpandedDetailTags}
                            setExpandedStackTags={setExpandedStackTags}
                          />
                        </Reveal>
                      );
                    })}
                  </div>
                ) : projectView === "image" ? (
                  <div className="relative z-10 mt-1 grid w-full grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-5">
                    {visibleProjects.map((project, index) => {
                      const openProject = () => setSelectedProject(project);
                      const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          openProject();
                        }
                      };

                      return (
                        <Reveal
                          key={`image-${activeCategory}-${selectedStackFilters.join("|")}-${project.title}-${project.image}`}
                          delay={Math.min(index * 0.035, 0.18)}
                        >
                          <ProjectImageCard
                            project={project}
                            onOpen={openProject}
                            onKeyDown={handleCardKeyDown}
                          />
                        </Reveal>
                      );
                    })}
                  </div>
                ) : (
                  <div className="relative z-10 mt-1 grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {visibleProjects.map((project, index) => {
                      const openProject = () => setSelectedProject(project);
                      const handleCardKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          openProject();
                        }
                      };

                      return (
                        <Reveal
                          key={`grid-${activeCategory}-${selectedStackFilters.join("|")}-${project.title}-${project.image}`}
                          delay={Math.min(index * 0.04, 0.2)}
                        >
                          <ProjectGridCard
                            project={project}
                            onOpen={openProject}
                            onKeyDown={handleCardKeyDown}
                            expandedDetailTags={expandedDetailTags}
                            expandedStackTags={expandedStackTags}
                            setExpandedDetailTags={setExpandedDetailTags}
                            setExpandedStackTags={setExpandedStackTags}
                          />
                        </Reveal>
                      );
                    })}
                  </div>
                )}

                {hasMoreProjects ? (
                  <Reveal className="flex w-full justify-center" delay={0.2}>
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCountByView((current) => ({
                          ...current,
                          [projectView]: (current[projectView] ?? getInitialVisibleCount(projectView)) + getLoadMoreStep(projectView),
                        }))
                      }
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
      className="custom-scrollbar relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-lg border border-white/10 bg-[linear-gradient(180deg,rgba(8,15,29,0.98),rgba(5,9,18,0.98))] shadow-[0_30px_120px_rgba(0,0,0,0.5)]"
    >
      <button
        type="button"
        aria-label="Close details"
        onClick={() => setSelectedProject(null)}
        className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/75 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/14 hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <div className="grid gap-0 lg:grid-cols-[minmax(340px,430px)_minmax(0,1fr)]">
        <div className="border-r border-white/10 bg-[#071120] p-6">
          <div className="mb-5 flex min-h-[56px] flex-wrap items-start justify-between gap-4">
            <div className="flex flex-wrap gap-2 pr-3">
              {modalProject.categories.map((category) => (
                <span
                  key={`${modalProject.title}-${category}`}
                  className="rounded-lg border border-cyan-400/30 bg-cyan-400/14 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-200"
                >
                  {category}
                </span>
              ))}
            </div>

            <div className="shrink-0 self-start">
              <ProjectRatingStars rating={modalProject.rating} developmentDate={getProjectDevelopmentDate(modalProject)} />
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#0b1322] p-3">
            <div className="relative pt-1">
              {modalProject.badge ? (
                <div className="pointer-events-none absolute right-3 top-3 z-[4] scale-[0.92] origin-top-right">
                  <ProjectFeatureBadge badge={modalProject.badge} />
                </div>
              ) : null}

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0d1628]">
                <Image
                  src={modalProject.image}
                  alt={modalProject.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 430px"
                  className="object-contain object-center p-2"
                />
              </div>
            </div>
          </div>

          {(modalIsMobileProject || modalLinks.length > 0) ? (
            <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.03] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                Live URLs
              </p>

              {modalIsMobileProject ? (
                <div className="mt-3 space-y-3">
                  {[
                    {
                      key: "ios",
                      label: "iOS App Store",
                      link: modalIosLink,
                    },
                    {
                      key: "android",
                      label: "Android Play Store",
                      link: modalAndroidLink,
                    },
                  ].map((item) =>
                    item.link ? (
                      <a
                        key={`${modalProject.title}-${item.key}-${item.link.url}`}
                        href={item.link.url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="interactive"
                        className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-400/10"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white">{item.label}</p>
                          <p className="truncate text-xs text-white/55">{item.link.url}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-white/55" />
                      </a>
                    ) : (
                      <div
                        key={`${modalProject.title}-${item.key}-missing`}
                        className="rounded-lg border border-dashed border-white/12 bg-white/[0.025] px-4 py-3"
                      >
                        <p className="text-sm font-semibold text-white">{item.label}</p>
                        <p className="mt-1 text-xs text-white/45">Not added yet</p>
                      </div>
                    ),
                  )}

                  {modalOtherLinks.length > 0 ? (
                    <div className="space-y-3 pt-1">
                      {modalOtherLinks.map((link) => (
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
                  ) : null}
                </div>
              ) : modalLinks.length > 0 ? (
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
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="p-6 md:p-8">
          <div className="space-y-6">
            <div className="space-y-4 pr-12">
              <div>
                <h3 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                  {modalProject.title}
                </h3>
              </div>

              <p className="text-base leading-8 text-white/72">
                {modalProject.description}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  {modalOverviewLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/75">
                  {modalProject.siteInfo?.trim() ||
                    modalProject.overview?.trim() ||
                    getGeneratedBusinessOverview(modalProject)}
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  {modalContributionLabel}
                </p>
                <p className="mt-3 text-sm leading-7 text-white/75">
                  {modalProject.experienceSummary?.trim() ||
                    modalProject.contribution?.trim() ||
                    getGeneratedContribution(modalProject)}
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {modalTags.stackTags.length > 0 ? (
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                    Core tech stack
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modalTags.stackTags.map((tag) => (
                      <span
                        key={`${modalProject.title}-stack-${tag}`}
                        className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {modalTags.detailTags.length > 0 ? (
                <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                    Solution categories
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {modalTags.detailTags.map((tag) => (
                      <span
                        key={`${modalProject.title}-detail-${tag}`}
                        className="rounded-lg border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {modalProject.details && modalProject.details.length > 0 ? (
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                  Project highlights
                </p>

                <ul className="mt-4 space-y-3 text-sm leading-7 text-white/75">
                  {modalProject.details.map((detail, detailIndex) => (
                    <li
                      key={`${modalProject.title}-detail-line-${detailIndex}`}
                      className="rounded-lg border border-white/10 bg-black/10 px-4 py-3"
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