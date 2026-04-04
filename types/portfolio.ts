export type ProjectCategory = string;

export interface ProjectCategoryDefinition {
  id: string;
  label: string;
  description?: string;
  group?: string;
  order?: number;
  aliases?: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  platform?: "Web" | "Android" | "iOS" | "Demo" | "Case Study" | string;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  src?: string;

  // Legacy single-link support.
  href: string | null;

  // Optional mobile store URLs.
  iosUrl?: string;
  androidUrl?: string;

  // v2 card support.
  links?: ProjectLink[];
  detailTags?: string[];
  stackTags?: string[];
  overview?: string;
  contribution?: string;
  details?: string[];
  developmentDate?: string;
  badge?: string;
  rating?: number;
  entryType?: "project" | "theme" | "reference";
  recommended?: boolean;

  // Flexible category support.
  tags: string[];
  categories: ProjectCategory[];
}

export interface Skill {
  name: string;
  icon: string | null;
}

export interface ContactLinks {
  email: string;
  location: string;
  calendarUrl: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface SiteContent {
  name: string;
  role: string;
  heroLead: string;
  aboutTitle: string;
  about: string[];
  availability: string;
  projectCategories: ProjectCategoryDefinition[];
  projects: Project[];
  skills: Skill[];
  contact: ContactLinks;
  profileImage: string;
}
