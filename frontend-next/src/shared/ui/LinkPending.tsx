"use client";

import { useLinkStatus } from "next/link";
import Spinner from "./Spinner";

/**
 * Covers a link with a spinner from the moment it's clicked until the next page is ready,
 * so a visitor sees the tap registered and doesn't click again. Place it inside a
 * positioned <Link>; the parent needs `relative` (or the link's own absolute positioning).
 */
export default function LinkPending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center bg-white/55 text-ka-green backdrop-blur-[1px]">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgba(31,77,58,.6)]">
        <Spinner size={20} />
      </span>
    </span>
  );
}
