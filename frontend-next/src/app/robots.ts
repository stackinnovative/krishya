import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

/** Lets search engines crawl the store, keeps private pages out, and points them to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = env.siteUrl.replace(/\/+$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/cart", "/checkout", "/wishlist"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
