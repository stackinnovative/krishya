import Skeleton from "@/shared/ui/Skeleton";

/** Layout-matched placeholder for the product detail page. Shown instantly on navigation (route loading.tsx) and while client data loads. */
export default function ProductDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading product" className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-[clamp(28px,5vw,72px)] px-[clamp(20px,4vw,56px)] py-[clamp(20px,2.6vw,36px)]">
      <Skeleton className="aspect-square w-full rounded-xl" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-5 w-5/6" />
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="mt-4 h-10 w-40" />
        <Skeleton className="mt-6 h-12 w-full rounded-full" />
        <Skeleton className="h-12 w-full rounded-full" />
      </div>
    </div>
  );
}
