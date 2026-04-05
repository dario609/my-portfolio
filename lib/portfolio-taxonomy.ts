import type { Project, ProjectCategory, ProjectCategoryDefinition } from "@/types/portfolio";

export const DEFAULT_PROJECT_CATEGORY_ID = "all";

function slugifyCategoryId(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function humanizeCategoryId(id: string) {
  const acronyms: Record<string, string> = {
    ai: "AI",
    ui: "UI",
    ux: "UX",
    saas: "SaaS",
    cms: "CMS",
    seo: "SEO",
    web3: "Web3",
  };

  return id
    .split("-")
    .filter(Boolean)
    .map((part) => acronyms[part] ?? (part.charAt(0).toUpperCase() + part.slice(1)))
    .join(" ");
}

export function buildProjectCategoryDefinitions(
  categories: Array<ProjectCategoryDefinition | string>,
): ProjectCategoryDefinition[] {
  const normalized = categories.map((category, index) => {
    if (typeof category === "string") {
      const label = category.trim();
      return {
        id: slugifyCategoryId(label),
        label,
        order: index,
      };
    }

    const label = category.label?.trim() || humanizeCategoryId(category.id);
    return {
      ...category,
      id: slugifyCategoryId(category.id || label),
      label,
      order: category.order ?? index,
      aliases: category.aliases?.filter(Boolean) ?? [],
    };
  });

  const seen = new Set<string>();
  const output: ProjectCategoryDefinition[] = [];

  const ensure = (definition: ProjectCategoryDefinition) => {
    if (!definition.id || seen.has(definition.id)) return;
    seen.add(definition.id);
    output.push(definition);
  };

  if (!normalized.some((category) => category.id === DEFAULT_PROJECT_CATEGORY_ID)) {
    ensure({
      id: DEFAULT_PROJECT_CATEGORY_ID,
      label: "All",
      description: "Browse every project",
      order: -1,
    });
  }

  normalized.forEach(ensure);
  return output.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function resolveProjectCategoryIds(
  projectCategories: ProjectCategory[] | undefined,
  categoryDefinitions: ProjectCategoryDefinition[],
) {
  const lookup = new Map<string, string>();

  categoryDefinitions.forEach((category) => {
    const values = [category.id, category.label, ...(category.aliases ?? [])];
    values.forEach((value) => {
      const key = slugifyCategoryId(value);
      if (key && !lookup.has(key)) {
        lookup.set(key, category.id);
      }
    });
  });

  return Array.from(
    new Set(
      (projectCategories ?? [])
        .map((category) => lookup.get(slugifyCategoryId(category)) ?? slugifyCategoryId(category))
        .filter(Boolean),
    ),
  );
}


export const UPGRADED_PROJECT_CATEGORIES: ProjectCategoryDefinition[] = buildProjectCategoryDefinitions([
  { id: "all", label: "All", description: "Browse every project", group: "system", order: 0 },
  { id: "web", label: "Web", order: 10 },
  { id: "mobile", label: "Mobile", order: 20 },
  { id: "ai-data", label: "AI/Data", aliases: ["ai", "data"], order: 30 },
  { id: "game-ar-vr", label: "Game/AR/VR", aliases: ["gaming", "ar", "vr"], order: 40 },
  { id: "blockchain-crypto", label: "Blockchain/Crypto", aliases: ["blockchain", "crypto", "web3"], order: 50 },
  { id: "desktop-enterprise-software", label: "Desktop/Enterprise Software", aliases: ["desktop", "enterprise"], order: 60 },
  { id: "automation-devops", label: "Automation/DevOps", aliases: ["automation", "devops"], order: 70 },
  { id: "security-qa", label: "Security/QA", aliases: ["security", "qa", "testing"], order: 80 },
  { id: "design-3d-multimedia", label: "Design/3D/Multimedia", aliases: ["design", "3d", "multimedia"], order: 90 },
]);

function projectKeywordBlob(project: Project) {
  return [
    project.title,
    project.description,
    project.href ?? "",
    project.badge ?? "",
    ...(project.categories ?? []),
    ...(project.tags ?? []),
    ...(project.detailTags ?? []),
    ...(project.stackTags ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function blobHasAny(blob: string, values: string[]) {
  return values.some((value) => blob.includes(value));
}

export function normalizeProjectCategories(project: Project): ProjectCategory[] {
  const blob = projectKeywordBlob(project);

  if (blobHasAny(blob, [
    "web3", "blockchain", "crypto", "cryptocurrency", "dao", "defi", "nft", "wallet", "solana", "ethereum", "token", "staking", "smart contract", "smartcontract",
  ])) return ["Blockchain/Crypto"];

  if (blobHasAny(blob, [
    "webxr", "vr", "virtual reality", "augmented reality", "metaverse", "unity", "unreal", "resonite", "somnium", "immersive", "game", "gaming",
  ])) return ["Game/AR/VR"];

  if (blobHasAny(blob, [
    "ios", "android", "app store", "google play", "mobile app", "flutter", "react native", "swift", "kotlin", "mobile game",
  ])) return ["Mobile"];

  if (blobHasAny(blob, [
    "automation", "workflow", "zapier", "make", "n8n", "integration", "devops", "docker", "kubernetes", "terraform", "ci/cd", "github actions", "infrastructure", "deployment", "monitoring",
  ])) return ["Automation/DevOps"];

  if (blobHasAny(blob, [
    "security", "penetration", "pentest", "vulnerability", "audit", "compliance", "qa", "quality assurance", "testing", "test automation", "cypress", "playwright", "selenium",
  ])) return ["Security/QA"];

  if (blobHasAny(blob, [
    "ai", "artificial intelligence", "openai", "llm", "gpt", "analytics", "data", "machine learning", "prediction", "recommendation", "ocr", "chatbot", "assistant",
  ])) return ["AI/Data"];

  if (blobHasAny(blob, [
    "desktop", "electron", "wpf", "windows", "crm", "erp", "pos", "operations", "enterprise", "backoffice", "admin panel", ".net", "internal tool",
  ])) return ["Desktop/Enterprise Software"];

  if (blobHasAny(blob, [
    "figma", "ui/ux", "ux", "3d", "multimedia", "motion", "animation", "branding", "render", "visual", "canva",
  ])) return ["Design/3D/Multimedia"];

  return ["Web"];
}

export function normalizeProject(project: Project): Project {
  return { ...project, categories: normalizeProjectCategories(project) };
}
