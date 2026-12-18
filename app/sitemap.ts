// Sitemap for search engines and AI crawlers. The site is one page, so the list is short.
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://wingman.albis.dev/", changeFrequency: "weekly", priority: 1 }];
}
