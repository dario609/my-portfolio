import { SiteHeader } from "@/components/site-header";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { AnimatedCursor } from "@/components/ui/animated-cursor";
import { FluidBackground } from "@/components/ui/fluid-background";
import { ScrollToTopButton } from "@/components/ui/scroll-to-top-button";
import { siteContent } from "@/data/site-content";
import { SpaceHeroCanvas } from "@/components/ui/space-hero-canvas";

export default function HomePage() {
  return (
    <main id="theme-root" className="theme-shell relative flex w-screen max-w-full flex-col overflow-hidden bg-[var(--bgColor)] text-[var(--textColor)] transition-[background-color,color] duration-300">
      <FluidBackground />
      <AnimatedCursor />
      <SiteHeader />
      <HeroSection content={siteContent} />
      <AboutSection content={siteContent} />
      <ProjectsSection content={siteContent} />
      <SkillsSection content={siteContent} />
      <ContactSection content={siteContent} />
      <ScrollToTopButton />
      <SpaceHeroCanvas />
    </main>
  );
}
