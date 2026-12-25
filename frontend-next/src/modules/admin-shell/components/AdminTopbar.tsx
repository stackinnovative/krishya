"use client";

import { Search } from "lucide-react";
import SearchableSelect, { type SearchableSelectOption } from "./SearchableSelect";
import AdminBreadcrumbs, { type AdminBreadcrumb } from "./AdminBreadcrumbs";

export default function AdminTopbar({
  title,
  subtitle,
  search,
  onSearchChange,
  searchPlaceholder = "Search",
  sortOptions,
  sortValue,
  onSortChange,
  breadcrumbs,
}: {
  title: string;
  subtitle: string;
  search?: string;
  onSearchChange?: (v: string) => void;
  searchPlaceholder?: string;
  /** Rendered next to the search box, mobile-only (om:hidden) - on desktop
   * the same sort control lives in AdminListFilterRow above the table
   * instead, so it isn't shown twice. */
  sortOptions?: SearchableSelectOption[];
  sortValue?: string;
  onSortChange?: (v: string) => void;
  breadcrumbs?: AdminBreadcrumb[];
}) {
  // On phones this root is `display: contents`, so the search row below becomes a direct child of the
  // page container and can stick to the top while the list scrolls under it. From `om` up it is the
  // normal flex row again (title left, search right).
  return (
    <div className="contents om:mb-[22px] om:flex om:flex-wrap om:items-start om:justify-between om:gap-4">
      <div className="mb-4 min-w-0 om:mb-0">
        {breadcrumbs && breadcrumbs.length > 0 && <AdminBreadcrumbs items={breadcrumbs} />}
        <h1 className="m-0 text-[30px] font-bold leading-[1.1] tracking-[-.02em]">{title}</h1>
        <p className="mt-1.5 mb-0 hidden text-[12.5px] text-[#8a8a8e] om:block">{subtitle}</p>
      </div>
      {onSearchChange && (
        <div className="sticky top-0 z-40 -mx-4 flex h-[60px] w-auto items-center gap-2 bg-[#f1f1ef] px-4 om:static om:mx-0 om:h-auto om:w-auto om:bg-transparent om:p-0">
          <div className="flex h-10 min-w-0 flex-[3] items-center gap-2 rounded-full border border-[#e9e9e6] bg-white px-4 om:w-[220px] om:flex-none">
            <Search size={15} color="#8a8a8e" className="flex-none" />
            <input
              value={search ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="min-w-0 flex-1 border-none bg-transparent text-[13px] text-[#141414] outline-none"
            />
          </div>
          {sortOptions && onSortChange && (
            <div className="min-w-0 flex-[2] om:hidden [&>button]:h-10 [&>button]:py-0">
              <SearchableSelect options={sortOptions} value={sortValue ?? ""} onChange={onSortChange} searchable={false} placeholder="Sort" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
