import type { Metadata } from "next";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { getOptimizedImageUrl } from "@/lib/cloudinary";
import { getProductBySlugForUserApi, getRelatedProductsApi } from "@/modules/products/api/storefront-product.api";
import { getStoreInfo } from "@/modules/settings/server";
import { productKeys } from "@/shared/query-keys";
import { breadcrumbSchema, JsonLd, productSchema } from "@/lib/structured-data";
import ProductDetailContent from "./ProductDetailContent";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const [product, store] = await Promise.all([
    getProductBySlugForUserApi(slug)
      .then((r) => r.data)
      .catch(() => null),
    getStoreInfo(),
  ]);

  if (!product) return { title: "Product not found" };

  const description = (product.shortDescription || product.description).slice(0, 160) || `Shop ${product.name} at ${store.storeName}.`;
  const image = product.images[0]?.url;

  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${store.storeName}`,
      description,
      images: image ? [{ url: getOptimizedImageUrl(image, 800) }] : undefined,
    },
  };
}

// Server-rendered (product details + related products) so a crawler sees
// the real product name/price/description/image in the initial HTML, at a
// readable /products/<slug> URL.
export default async function ProductDetailsPage({ params }: Params) {
  const { slug } = await params;
  const queryClient = new QueryClient();

  const product = await queryClient
    .fetchQuery({
      queryKey: [...productKeys.userDetails, "slug", slug],
      queryFn: () => getProductBySlugForUserApi(slug),
    })
    .then((r) => r.data)
    .catch(() => null);

  if (product) {
    await queryClient.prefetchQuery({
      queryKey: [...productKeys.related, product.category.id, product.id],
      queryFn: () => getRelatedProductsApi(product.category.id, product.id),
    });
  }

  const store = await getStoreInfo();
  const schema = product
    ? productSchema({
        id: product.id,
        name: product.name,
        slug: product.slug,
        description: product.shortDescription || product.description,
        categoryName: product.category.name,
        images: product.images.map((image) => image.url),
        variants: product.variants,
        storeName: store.storeName,
      })
    : null;

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      {schema && <JsonLd data={schema} />}
      {product && (
        <JsonLd
          data={breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/products" },
            { name: product.category.name, path: `/shop/${product.category.slug}` },
            { name: product.name, path: `/products/${product.slug}` },
          ])}
        />
      )}
      <ProductDetailContent slug={slug} />
    </HydrationBoundary>
  );
}
