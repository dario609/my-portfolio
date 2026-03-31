import type { Project, ProjectCategory, ProjectCategoryDefinition } from "@/types/portfolio";

export const DEFAULT_PROJECT_CATEGORY_ID = "all";

const ACRONYM_WORDS = new Map<string, string>([
  ["ai", "AI"],
  ["ui", "UI"],
  ["ux", "UX"],
  ["b2b", "B2B"],
  ["saas", "SaaS"],
  ["api", "API"],
  ["crm", "CRM"],
  ["cms", "CMS"],
  ["seo", "SEO"],
  ["web3", "Web3"],
]);

function titleCaseWord(word: string) {
  const normalized = word.toLowerCase();
  const acronym = ACRONYM_WORDS.get(normalized);

  if (acronym) {
    return acronym;
  }

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function slugifyCategoryId(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function humanizeCategoryId(id: string) {
  return id
    .split("-")
    .filter(Boolean)
    .map((part) => titleCaseWord(part))
    .join(" ");
}

function normalizeCategoryDefinition(
  category: ProjectCategoryDefinition | string,
  order: number,
): ProjectCategoryDefinition {
  if (typeof category === "string") {
    const label = category.trim();
    return {
      id: slugifyCategoryId(label),
      label: label || humanizeCategoryId(`${order + 1}`),
      order,
    };
  }

  const label = category.label?.trim() || humanizeCategoryId(category.id);
  return {
    ...category,
    id: slugifyCategoryId(category.id || label),
    label,
    aliases: category.aliases?.filter(Boolean) ?? [],
    order: category.order ?? order,
  };
}

export function buildProjectCategoryDefinitions(
  categories: Array<ProjectCategoryDefinition | string>,
) {
  const normalized = categories.map((category, index) => normalizeCategoryDefinition(category, index));
  const seen = new Set<string>();
  const definitions: ProjectCategoryDefinition[] = [];

  const ensureDefinition = (definition: ProjectCategoryDefinition) => {
    if (!definition.id || seen.has(definition.id)) {
      return;
    }

    seen.add(definition.id);
    definitions.push(definition);
  };

  if (!normalized.some((category) => category.id === DEFAULT_PROJECT_CATEGORY_ID)) {
    ensureDefinition({
      id: DEFAULT_PROJECT_CATEGORY_ID,
      label: "All",
      description: "Browse every project",
      order: -1,
    });
  }

  normalized.forEach(ensureDefinition);

  return definitions.sort((left, right) => (left.order ?? 0) - (right.order ?? 0));
}

export function buildProjectCategoryLookup(categories: ProjectCategoryDefinition[]) {
  const lookup = new Map<string, ProjectCategoryDefinition>();

  categories.forEach((category) => {
    const register = (value?: string | null) => {
      if (!value) return;
      const key = slugifyCategoryId(value);
      if (!key || lookup.has(key)) return;
      lookup.set(key, category);
    };

    register(category.id);
    register(category.label);
    category.aliases?.forEach(register);
  });

  return lookup;
}

export function resolveProjectCategoryIds(
  projectCategories: ProjectCategory[] | undefined,
  categoryDefinitions: ProjectCategoryDefinition[],
) {
  const lookup = buildProjectCategoryLookup(categoryDefinitions);
  const ids = (projectCategories ?? [])
    .map((category) => lookup.get(slugifyCategoryId(category))?.id ?? slugifyCategoryId(category))
    .filter(Boolean);

  return Array.from(new Set(ids));
}

export function resolveProjectCategoryLabels(
  projectCategories: ProjectCategory[] | undefined,
  categoryDefinitions: ProjectCategoryDefinition[],
) {
  const lookup = buildProjectCategoryLookup(categoryDefinitions);
  const labels = (projectCategories ?? [])
    .map((category) => {
      const match = lookup.get(slugifyCategoryId(category));
      return match?.label ?? humanizeCategoryId(slugifyCategoryId(category));
    })
    .filter(Boolean);

  return Array.from(new Set(labels.length > 0 ? labels : ["Project"]));
}

export function getProjectPrimaryCategoryLabel(
  project: Pick<Project, "categories">,
  categoryDefinitions: ProjectCategoryDefinition[],
  fallback = "Business",
) {
  return resolveProjectCategoryLabels(project.categories, categoryDefinitions)[0] ?? fallback;
}
