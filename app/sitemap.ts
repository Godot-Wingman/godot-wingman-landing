// Sitemap for search engines and AI crawlers. The site is one page, so the list is short.
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // The site is built only when it changes, so the build time is the time of the last change.
  return [{ url: `${SITE_URL}/`, lastModified: new Date(), images: [`${SITE_URL}/images/editor.webp`] }];
}
