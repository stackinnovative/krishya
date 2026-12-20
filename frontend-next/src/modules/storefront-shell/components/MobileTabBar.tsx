"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartCount } from "@/modules/cart/hooks/useCart";
import { useWishlistIds } from "@/modules/wishlist/hooks/useWishlist";
import { useStorefrontUI } from "./StorefrontUIProvider";
import { BagIcon, GridIcon, HeartIcon, HomeIcon, MenuIcon } from "./icons";

const MORE_PATHS = ["/about", "/blog", "/faq", "/contact", "/policies"];

/** Green strip after the footer that keeps its last line clear of the fixed tab bar (taller on product pages, which add a buy bar above it). */
export function TabBarSpacer() {
  const pathname = usePathname();
  return <div aria-hidden="true" className="ka-tabbar-spacer flex-none bg-ka-green" data-tall={pathname.startsWith("/products/")} />;
}

type TabKey = "home" | "shop" | "wishlist" | "cart" | "more";
const TAB_ORDER: TabKey[] = ["home", "shop", "wishlist", "cart", "more"];

/** Floating gold circle that marks the selected tab. It glides between columns; the tab underneath hides its own icon while the circle is on it. */
function Tab({
  label,
  icon,
  active,
  badge,
  href,
  onTap,
  expanded,
}: {
  label: string;
  icon: React.ReactNode;
  active: boolean;
  badge?: number;
  href?: string;
  onTap?: () => void;
  expanded?: boolean;
}) {
  const content = (
    <>
      <span className="relative grid h-8 w-8 place-items-center">
        <span className={`grid place-items-center transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-0" : "text-ka-cream/70 opacity-100"}`}>
          {icon}
        </span>
        {!!badge && (
          <span
            key={badge}
            className="animate-ka-badge-pop absolute -right-2.5 -top-1.5 z-20 grid h-[17px] min-w-[17px] place-items-center rounded-full border-[1.5px] border-ka-green bg-ka-gold px-1 text-[10px] font-bold leading-none text-ka-on-gold"
          >
            {badge}
          </span>
        )}
      </span>
      <span className={`text-[10.5px] font-medium leading-none text-ka-cream/70 transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-0" : "opacity-100"}`}>
        {label}
      </span>
    </>
  );

  const className = "relative z-10 flex h-full flex-col items-center justify-end gap-[5px] pb-[9px] transition-transform duration-150 active:scale-90 motion-reduce:transition-none";

  return href ? (
    <Link href={href} aria-current={active ? "page" : undefined} onClick={onTap} className={className}>
      {content}
    </Link>
  ) : (
    <button type="button" onClick={onTap} aria-expanded={expanded} className={className}>
      {content}
    </button>
  );
}

/**
 * Phone-only floating bottom navigation (Home, Shop, Wishlist, Cart, More) from the design.
 * A green pill with a gold circle over the selected tab. The circle glides to the next tab, and
 * moves the moment you tap, before the new page arrives. "More" opens the menu drawer.
 */
export default function MobileTabBar() {
  const pathname = usePathname();
  const { overlay, openMenu } = useStorefrontUI();
  const { data: cartCount } = useCartCount();
  const { data: wishIds } = useWishlistIds();
  // The last link tapped, remembered with the page it was tapped on. It only counts while the page hasn't changed.
  const [tapped, setTapped] = useState<{ key: TabKey; from: string } | null>(null);

  const currentKey: TabKey | null =
    pathname === "/"
      ? "home"
      : pathname === "/products" || pathname.startsWith("/products/")
        ? "shop"
        : pathname === "/wishlist"
          ? "wishlist"
          : pathname === "/cart" || pathname.startsWith("/checkout")
            ? "cart"
            : null;
  const linkKey = tapped && tapped.from === pathname ? tapped.key : currentKey;
  const moreActive = overlay === "menu" || MORE_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  const activeKey: TabKey | null = moreActive ? "more" : linkKey;
  const activeIndex = activeKey ? TAB_ORDER.indexOf(activeKey) : -1;

  const tapLink = (key: TabKey) => () => setTapped({ key, from: pathname });

  const circleIcon: Record<TabKey, React.ReactNode> = {
    home: <HomeIcon size={24} strokeWidth={1.9} />,
    shop: <GridIcon size={24} strokeWidth={1.9} />,
    wishlist: <HeartIcon size={24} strokeWidth={1.9} filled />,
    cart: <BagIcon size={24} strokeWidth={1.9} />,
    more: <MenuIcon size={24} strokeWidth={1.9} />,
  };

  return (
    <nav
      aria-label="App navigation"
      className="fixed inset-x-0 bottom-0 z-50 rounded-t-[22px] bg-ka-green pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_30px_-14px_rgba(31,77,58,.55)] ka:hidden"
    >
      <div className="relative grid h-[62px] grid-cols-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-[10px] z-20 grid h-[60px] w-[60px] place-items-center rounded-full border-[4px] border-ka-cream bg-ka-gold text-ka-green shadow-[0_10px_24px_-10px_rgba(0,0,0,.45)] transition-[left,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
          style={{ left: `calc(${Math.max(activeIndex, 0)} * 20% + 10% - 30px)`, opacity: activeIndex < 0 ? 0 : 1 }}
        >
          {activeKey && circleIcon[activeKey]}
        </span>

        <Tab href="/" onTap={tapLink("home")} label="Home" icon={<HomeIcon size={22} strokeWidth={1.7} />} active={activeKey === "home"} />
        <Tab href="/products" onTap={tapLink("shop")} label="Shop" icon={<GridIcon size={22} strokeWidth={1.7} />} active={activeKey === "shop"} />
        <Tab
          href="/wishlist"
          onTap={tapLink("wishlist")}
          label="Wishlist"
          icon={<HeartIcon size={22} strokeWidth={1.7} />}
          active={activeKey === "wishlist"}
          badge={wishIds?.data?.length}
        />
        <Tab
          href="/cart"
          onTap={tapLink("cart")}
          label="Cart"
          icon={<BagIcon size={22} strokeWidth={1.7} />}
          active={activeKey === "cart"}
          badge={cartCount?.data}
        />
        <Tab onTap={openMenu} label="More" icon={<MenuIcon size={22} strokeWidth={1.7} />} active={activeKey === "more"} expanded={overlay === "menu"} />
      </div>
    </nav>
  );
}
