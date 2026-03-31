import type { ProjectCategory, ProjectCategoryDefinition } from "@/types/portfolio";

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
