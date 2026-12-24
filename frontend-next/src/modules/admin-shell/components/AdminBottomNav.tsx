"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { ADMIN_NAV } from "../registry";

/** Items shown directly in the bottom bar; everything else stays reachable through "More". */
const BOTTOM_NAV_KEYS = ["dashboard", "orders", "products", "revenue"];

/**
 * Mobile-only bottom navigation for the admin. Reuses ADMIN_NAV so it stays in
 * step with the sidebar. "More" opens the existing sidebar drawer for the rest.
 */
export default function AdminBottomNav({ onMore }: { onMore: () => void }) {
  const pathname = usePathname();
  const items = ADMIN_NAV.filter((item) => BOTTOM_NAV_KEYS.includes(item.key));

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 flex items-stretch justify-around border-t border-[#e6e6e3] bg-white om:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(item.href + "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.key}
            href={item.href}
            className="flex flex-1 flex-col items-center gap-0.5 py-2 text-[10.5px] font-semibold transition-colors"
            style={{ color: active ? "#141414" : "#8a8a8e" }}
          >
            <Icon size={20} strokeWidth={active ? 2.2 : 1.7} />
            <span>{item.label}</span>
          </Link>
        );
      })}
      <button
        type="button"
        onClick={onMore}
        className="flex flex-1 cursor-pointer flex-col items-center gap-0.5 py-2 text-[10.5px] font-semibold text-[#8a8a8e]"
      >
        <Menu size={20} strokeWidth={1.7} />
        <span>More</span>
      </button>
    </nav>
  );
}
