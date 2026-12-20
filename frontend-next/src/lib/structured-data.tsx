import { env } from "@/lib/env";

/** Schema.org JSON-LD for search engines and AI assistants. Built from data the pages already load - nothing is invented. */

const SITE_URL = env.siteUrl.replace(/\/+$/, "");

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** Serialises JSON-LD for a <script> tag. Escaping "<" stops the data from closing the tag early. */
export const toJsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Renders a JSON-LD block into the page's initial HTML, where crawlers read it. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(data) }} />;
}

export type BreadcrumbItem = { name: string; path: string };

export const breadcrumbSchema = (items: BreadcrumbItem[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export type OrganizationInput = {
  storeName: string;
  email: string;
  phone: string;
  address: string;
  logoUrl: string | null;
};

export const organizationSchema = (store: OrganizationInput) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: store.storeName,
  url: SITE_URL,
  logo: store.logoUrl ?? absoluteUrl("/brand/krishay-logo.png"),
  ...(store.email && { email: store.email }),
  ...(store.phone && { telephone: store.phone }),
  ...(store.address && {
    address: { "@type": "PostalAddress", streetAddress: store.address, addressCountry: "IN" },
  }),
});

export type ProductSchemaInput = {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryName: string;
  images: string[];
  variants: { price: number; stock: number }[];
  storeName: string;
};

/** Product with price range and stock, for Google Shopping and AI shopping answers. Returns null when there's nothing to sell. */
export const productSchema = (product: ProductSchemaInput) => {
  if (product.variants.length === 0) return null;
  const prices = product.variants.map((v) => v.price);
  const inStock = product.variants.some((v) => v.stock > 0);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    sku: product.id,
    category: product.categoryName,
    image: product.images,
    brand: { "@type": "Brand", name: product.storeName },
    url: absoluteUrl(`/products/${product.slug}`),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: product.variants.length,
      availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: absoluteUrl(`/products/${product.slug}`),
    },
  };
};

export type ArticleSchemaInput = {
  title: string;
  description: string;
  slug: string;
  imageUrl: string | null;
  publishedAt: string | null;
  storeName: string;
};

export const articleSchema = (article: ArticleSchemaInput) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: article.title,
  description: article.description,
  url: absoluteUrl(`/blog/${article.slug}`),
  ...(article.imageUrl && { image: [article.imageUrl] }),
  ...(article.publishedAt && { datePublished: article.publishedAt }),
  author: { "@type": "Organization", name: article.storeName },
  publisher: { "@type": "Organization", name: article.storeName, logo: { "@type": "ImageObject", url: absoluteUrl("/brand/krishay-logo.png") } },
});
