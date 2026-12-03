/** Placeholder block shown while content loads. Pass size and shape with `className` (e.g. "h-4 w-40 rounded"). */
export default function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`animate-pulse rounded bg-ka-sand ${className}`} />;
}
