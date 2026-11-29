import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { getActiveCategories } from "@/modules/categories/server";

/** Rebuild the sitemap at most once an hour, so new products and posts appear without a redeploy. */
export const revalidate = 3600;

const PAGE_SIZE = 100;
const MAX_PAGES = 50;

/** One page of a public list endpoint. Products send `hasMore`, blogs send `totalPages`. */
type SlugListPage = {
  data?: { slug: string }[];
  hasMore?: boolean;
  totalPages?: number;
};

/** Reads every page of a public list and returns the slugs. A failed request ends the list early, so the sitemap still builds. */
async function fetchAllSlugs(path: string): Promise<string[]> {
  const slugs: string[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    try {
      const res = await fetch(`${env.backendApiUrl}${path}?page=${page}&limit=${PAGE_SIZE}`, {
        next: { revalidate: 3600 },
      });
      if (!res.ok) break;
      const json = (await res.json()) as SlugListPage;
      slugs.push(...(json.data ?? []).map((item) => item.slug));
      const hasMore = json.hasMore ?? (json.totalPages !== undefined && page < json.totalPages);
      if (!hasMore) break;
    } catch {
      break;
    }
  }
  return slugs;
}

const STATIC_PATHS = [
  { path: "", priority: 1 },
  { path: "/products", priority: 0.8 },
  { path: "/about", priority: 0.5 },
  { path: "/blog", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
  { path: "/faq", priority: 0.5 },
  { path: "/policies/privacy", priority: 0.3 },
  { path: "/policies/returns", priority: 0.3 },
  { path: "/policies/shipping", priority: 0.3 },
  { path: "/policies/terms", priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = env.siteUrl.replace(/\/+$/, "");

  const [categories, productSlugs, blogSlugs] = await Promise.all([
    getActiveCategories(),
    fetchAllSlugs("/products/list"),
    fetchAllSlugs("/blogs/list"),
  ]);

  return [
    ...STATIC_PATHS.map(({ path, priority }) => ({ url: `${siteUrl}${path}`, priority })),
    ...categories.map((category) => ({
      url: `${siteUrl}/shop/${encodeURIComponent(category.slug)}`,
      priority: 0.7,
    })),
    ...productSlugs.map((slug) => ({
      url: `${siteUrl}/products/${encodeURIComponent(slug)}`,
      priority: 0.9,
    })),
    ...blogSlugs.map((slug) => ({
      url: `${siteUrl}/blog/${encodeURIComponent(slug)}`,
      priority: 0.6,
    })),
  ];
}
