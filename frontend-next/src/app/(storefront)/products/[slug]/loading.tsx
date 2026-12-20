import ProductDetailSkeleton from "@/modules/products/components/storefront/ProductDetailSkeleton";

/** Shown the instant a product card is tapped, while the product page's data loads on the server. */
export default function Loading() {
  return <ProductDetailSkeleton />;
}
