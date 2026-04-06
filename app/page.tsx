import { StructuredData } from "@/components/seo/structured-data";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { siteContent } from "@/data/site-content";
import { ClientBackgroundEffects, ClientForegroundEffects } from "@/components/client-effects";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <main
      id="theme-root"
      className="theme-shell relative flex w-screen max-w-full flex-col overflow-hidden bg-[var(--bgColor)] text-[var(--textColor)] transition-[background-color,color] duration-300"
    >
      <StructuredData />
      <ClientBackgroundEffects />
      <SiteHeader />
      <HeroSection content={siteContent} />
      <AboutSection content={siteContent} />
      <ProjectsSection content={siteContent} />
      <SkillsSection content={siteContent} />
      <ContactSection content={siteContent} />
      <ClientForegroundEffects />
    </main>
  );
}
