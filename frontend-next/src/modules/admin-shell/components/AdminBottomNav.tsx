"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { ADMIN_NAV } from "../registry";

/** Items shown directly in the bar; everything else stays reachable through "More". */
const BOTTOM_NAV_KEYS = ["dashboard", "orders", "products", "revenue"];
const MORE_INDEX = BOTTOM_NAV_KEYS.length;
const SLOT_COUNT = BOTTOM_NAV_KEYS.length + 1;

/**
 * Mobile-only floating bottom navigation for the admin. It matches the sidebar:
 * a dark pill with a white active tab that glides between slots. The active
 * tab moves the moment you tap, before the next page is ready. "More" opens
 * the existing sidebar drawer for the rest of the pages.
 */
export default function AdminBottomNav({ onMore, menuOpen }: { onMore: () => void; menuOpen: boolean }) {
  const pathname = usePathname();
  // The last link tapped, remembered with the page it was tapped on. It only counts while the page hasn't changed.
  const [tapped, setTapped] = useState<{ href: string; from: string } | null>(null);

  const items = ADMIN_NAV.filter((item) => BOTTOM_NAV_KEYS.includes(item.key));
  const shownPath = tapped && tapped.from === pathname ? tapped.href : pathname;
  const activeIndex = menuOpen
    ? MORE_INDEX
    : items.findIndex((item) => shownPath === item.href || shownPath.startsWith(item.href + "/"));

  return (
    <nav
      aria-label="Admin navigation"
      className="fixed inset-x-3 z-[58] rounded-[24px] bg-[#1d1d1f] p-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,.55)] om:hidden"
      style={{ bottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="relative grid h-[58px]" style={{ gridTemplateColumns: `repeat(${SLOT_COUNT}, minmax(0, 1fr))` }}>
        {/* White pill that glides under the active tab, same look as the sidebar's active item. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 rounded-[18px] bg-white shadow-[0_6px_16px_rgba(0,0,0,.3)] transition-[left,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
          style={{
            width: `${100 / SLOT_COUNT}%`,
            left: `${(Math.max(activeIndex, 0) * 100) / SLOT_COUNT}%`,
            opacity: activeIndex < 0 ? 0 : 1,
          }}
        />

        {items.map((item, i) => {
          const active = i === activeIndex;
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setTapped({ href: item.href, from: pathname })}
              className="relative z-10 flex flex-col items-center justify-center gap-[3px] transition-transform duration-150 active:scale-90 motion-reduce:transition-none"
              style={{ color: active ? "#141414" : "#8d8d92" }}
            >
              <Icon size={20} strokeWidth={active ? 2.1 : 1.7} />
              <span className="text-[10.5px] font-semibold leading-none">{item.label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onMore}
          aria-expanded={menuOpen}
          className="relative z-10 flex cursor-pointer flex-col items-center justify-center gap-[3px] transition-transform duration-150 active:scale-90 motion-reduce:transition-none"
          style={{ color: menuOpen ? "#141414" : "#8d8d92" }}
        >
          <Menu size={20} strokeWidth={menuOpen ? 2.1 : 1.7} />
          <span className="text-[10.5px] font-semibold leading-none">More</span>
        </button>
      </div>
    </nav>
  );
}
