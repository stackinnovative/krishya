"use client";

import { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminTopbar from "./AdminTopbar";
import AdminBottomNav from "./AdminBottomNav";
import type { SearchableSelectOption } from "./SearchableSelect";
import type { AdminBreadcrumb } from "./AdminBreadcrumbs";

export default function AdminShell({
  title,
  subtitle,
  search,
  onSearchChange,
  searchPlaceholder,
  sortOptions,
  sortValue,
  onSortChange,
  breadcrumbs,
  children,
}: {
  title: string;
  subtitle: string;
  search?: string;
  onSearchChange?: (v: string) => void;
  searchPlaceholder?: string;
  sortOptions?: SearchableSelectOption[];
  sortValue?: string;
  onSortChange?: (v: string) => void;
  breadcrumbs?: AdminBreadcrumb[];
  children: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#1d1d1f]">
      {drawerOpen && (
        <div
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-[55] bg-black/45 om:hidden"
        />
      )}

      <AdminSidebar open={drawerOpen} onNavigate={() => setDrawerOpen(false)} />
      <AdminBottomNav onMore={() => setDrawerOpen(true)} menuOpen={drawerOpen} />

      {/* overflow-hidden is desktop-only: on phones any overflow:hidden ancestor would break the sticky search and filter rows. */}
      <main className="min-h-screen min-w-0 flex-1 overflow-visible rounded-none om:overflow-hidden bg-[#f1f1ef] om:my-2.5 om:mr-2.5 om:ml-0 om:rounded-[28px]">
        <div className="mx-auto max-w-[1400px] box-border px-4 pb-24 pt-[18px] om:px-8 om:pb-10 om:pt-[26px]">
          <AdminTopbar
            title={title}
            subtitle={subtitle}
            search={search}
            onSearchChange={onSearchChange}
            searchPlaceholder={searchPlaceholder}
            sortOptions={sortOptions}
            sortValue={sortValue}
            onSortChange={onSortChange}
            breadcrumbs={breadcrumbs}
          />
          {children}
        </div>
      </main>
    </div>
  );
}
