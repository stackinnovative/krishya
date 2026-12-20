import type { Metadata } from "next";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { getAllProductsForUserApi, getFeaturedProductsApi, getProductByIdForUserApi } from "@/modules/products/api/storefront-product.api";
import { getBannerUserApi, getHeroUserApi, getTestimonialUserApi } from "@/modules/home-content/api/home-content.api";
import { getActiveCategoriesApi } from "@/modules/categories/api/category.api";
import { getAboutApi } from "@/modules/about/api/about.api";
import { getBlogListApi } from "@/modules/blog/api/blog.api";
import { getHomeFaqsApi } from "@/modules/faq/api/faq.api";
import { HOME_BLOG_QUERY } from "@/modules/blog/constants";
import { aboutKeys, blogKeys, categoryKeys, faqKeys, homeContentKeys, productKeys } from "@/shared/query-keys";
import { getStoreInfo } from "@/modules/settings/server";
import { JsonLd, organizationSchema } from "@/lib/structured-data";
import HomeContent from "./HomeContent";

/** Only the canonical URL here - the title and description come from the root layout. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

// Server-rendered so the homepage's real content (featured products,
// categories, promo copy) is present in the initial HTML for search engines
// and AI crawlers that don't execute JavaScript - previously this whole page
// was a client component that fetched everything after hydration, so a
// non-JS crawler saw an empty shell.
export default async function LandingPage() {
  const queryClient = new QueryClient();
  const newestFilters = { search: "", sort: "newest" };

  // Hero slides, then the product each one spotlights - so the slideshow and
  // its product cards are in the first HTML instead of popping in after load.
  const prefetchHeroes = async () => {
    await queryClient.prefetchQuery({ queryKey: homeContentKeys.heroUser, queryFn: getHeroUserApi });
    const heroes = queryClient.getQueryData<Awaited<ReturnType<typeof getHeroUserApi>>>(homeContentKeys.heroUser)?.data ?? [];
    const spotlightIds = [...new Set(heroes.map((h) => h.spotlightProductId).filter((id): id is string => Boolean(id)))];
    await Promise.all(
      spotlightIds.map((id) => queryClient.prefetchQuery({ queryKey: [...productKeys.userDetails, id], queryFn: () => getProductByIdForUserApi(id) })),
    );
  };

  await Promise.all([
    prefetchHeroes(),
    queryClient.prefetchQuery({ queryKey: productKeys.featured, queryFn: getFeaturedProductsApi }),
    queryClient.prefetchQuery({ queryKey: categoryKeys.active, queryFn: getActiveCategoriesApi }),
    queryClient.prefetchQuery({ queryKey: homeContentKeys.testimonialsUser, queryFn: getTestimonialUserApi }),
    queryClient.prefetchQuery({ queryKey: homeContentKeys.bannerUser, queryFn: getBannerUserApi }),
    queryClient.prefetchQuery({ queryKey: aboutKeys.all, queryFn: getAboutApi }),
    queryClient.prefetchQuery({ queryKey: [...blogKeys.userList, HOME_BLOG_QUERY], queryFn: () => getBlogListApi(HOME_BLOG_QUERY) }),
    queryClient.prefetchQuery({ queryKey: faqKeys.home, queryFn: getHomeFaqsApi }),
    queryClient.prefetchInfiniteQuery({
      queryKey: [...productKeys.userList, newestFilters],
      queryFn: ({ pageParam }: { pageParam: number }) => getAllProductsForUserApi({ ...newestFilters, page: pageParam }),
      initialPageParam: 1,
    }),
  ]);

  const store = await getStoreInfo();

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <JsonLd data={organizationSchema(store)} />
      <HomeContent />
    </HydrationBoundary>
  );
}
