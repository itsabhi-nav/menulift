import type { MetadataRoute } from "next";
import { blockSearchIndex, normalizedSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview pages must remain crawlable so crawlers can see their noindex metadata.
  if (blockSearchIndex) return { rules: [
    { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    { userAgent: "GPTBot", disallow: "/" },
  ] };
  return {
    rules: [
      { userAgent: ["*", "OAI-SearchBot", "PerplexityBot"], allow: "/", disallow: ["/credits", "/hi/credits", "/admin", "/api/"] },
      { userAgent: "GPTBot", disallow: "/" },
    ],
    sitemap: `${normalizedSiteUrl}/sitemap.xml`,
  };
}
