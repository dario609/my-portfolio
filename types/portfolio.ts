export type ProjectCategory =
  | "All"
  | "E-commerce"
  | "Finance"
  | "Web Apps"
  | "Portfolio"
  | "Business"
  | "Health"
  | "Real Estate"
  | "Mobile"
  | "AI"
  | "Automation"
;

export interface Project {
  title: string;
  description: string;
  image: string;
  src?: string;
  href: string | null;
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
  projectCategories: ProjectCategory[];
  projects: Project[];
  skills: Skill[];
  contact: ContactLinks;
  profileImage: string;
}
