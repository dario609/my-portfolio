import { siteContent } from "@/data/site-content";
import { siteConfig } from "@/lib/site-config";

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: "Full-stack Developer",
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    image: siteConfig.image,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location,
    },
    knowsAbout: siteContent.skills.map((skill) => skill.name),
    sameAs: siteConfig.socialLinks,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
