import { siteContent } from "@/data/site-content";

const fallbackSiteUrl = "https://example.com";
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || fallbackSiteUrl;

function normalizeUrl(url: string) {
  return url.endsWith("/") ? url.slice(0, -1) : url;
}

function isAbsoluteUrl(value?: string | null) {
  return Boolean(value && /^https?:\/\//i.test(value));
}

const siteUrl = normalizeUrl(rawSiteUrl);
const description = `${siteContent.role} ${siteContent.heroLead}`;
const title = `${siteContent.name} | Full-stack Developer Portfolio`;
const socialLinks = [siteContent.contact.githubUrl, siteContent.contact.linkedinUrl].filter(isAbsoluteUrl) as string[];

export const siteConfig = {
  name: siteContent.name,
  title,
  description,
  siteUrl,
  keywords: [
    "full-stack developer",
    "portfolio",
    "Next.js developer",
    "React developer",
    "AI automation",
    "blockchain developer",
    "web developer",
    siteContent.name,
  ],
  email: siteContent.contact.email,
  location: siteContent.contact.location,
  image: `${siteUrl}${siteContent.profileImage}`,
  socialLinks,
} as const;
