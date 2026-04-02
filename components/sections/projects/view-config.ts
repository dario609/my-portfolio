export const PROJECT_VIEW_CONFIG = {
  cards: {
    initial: 6,
    step: 6,
    desktopGridClass: "xl:grid-cols-3",
  },
  list: {
    initial: 10,
    step: 10,
    desktopGridClass: "grid-cols-1",
  },
  image: {
    initial: 10,
    step: 10,
    desktopGridClass: "xl:grid-cols-5",
  },
} as const;

export type ProjectViewMode = keyof typeof PROJECT_VIEW_CONFIG;

export function getProjectViewConfig(view: ProjectViewMode) {
  return PROJECT_VIEW_CONFIG[view];
}
