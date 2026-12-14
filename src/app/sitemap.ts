import type { MetadataRoute } from "next";
import { pageAlternates, seoPages, normalizedSiteUrl, visiblePath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "how-it-works", "pricing", "results", "about", "faq", "book", "check", "partners", "privacy", "terms", ...seoPages.map((p) => p.path)];
  return pages.flatMap((p) => (["en", "hi"] as const).map((locale) => ({
    url: `${normalizedSiteUrl}${visiblePath(locale, p)}`,
    alternates: { languages: pageAlternates(locale, p).languages },
  })));
}
