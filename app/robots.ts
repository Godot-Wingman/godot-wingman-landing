// Allows every crawler and points them to the sitemap.
import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://wingman.albis.dev/sitemap.xml",
  };
}
