import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const isProductionUrl = siteConfig.siteUrl !== "https://example.com";

  return {
    rules: {
      userAgent: "*",
      allow: isProductionUrl ? "/" : undefined,
      disallow: isProductionUrl ? undefined : "/",
    },
    sitemap: isProductionUrl ? `${siteConfig.siteUrl}/sitemap.xml` : undefined,
  };
}
