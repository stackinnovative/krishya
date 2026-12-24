"use client";

/**
 * The row of list-level controls (status filter pills, date range, sort)
 * that sits above the table card - shared by every admin list page (Products,
 * Categories, Orders, Users) so they stay pixel-identical instead of
 * drifting per page. Stacks to its own lines on mobile; from the `om`
 * breakpoint up, filters sit left and everything else (date range, sort)
 * sits right on one row.
 *
 * `right`'s sort control should itself be `hidden om:block` - on mobile the
 * same sort state already renders next to the search box in the topbar
 * (via AdminPageShell's sortOptions/sortValue/onSortChange), so it isn't
 * shown a second time here.
 */
export default function AdminListFilterRow({
  filters,
  right,
}: {
  filters?: React.ReactNode;
  right?: React.ReactNode;
}) {
  // On phones the wrapper is `display: contents` so the filter pills become a direct child of the page
  // and stick under the sticky search row (top-[60px] matches its height in AdminTopbar). The date
  // range scrolls away normally. From `om` up it is a plain flex row again.
  return (
    <div className={`contents om:mb-4 om:flex om:items-end om:gap-3 ${filters ? "om:justify-between" : "om:justify-end"}`}>
      {filters && (
        <div className="sticky top-[60px] z-30 -mx-4 bg-[#f1f1ef] px-4 py-2.5 shadow-[0_10px_16px_-16px_rgba(0,0,0,.35)] om:static om:mx-0 om:min-w-0 om:bg-transparent om:p-0 om:shadow-none">
          {filters}
        </div>
      )}
      {right && <div className="mb-3 flex flex-none flex-wrap items-end gap-2 om:mb-0">{right}</div>}
    </div>
  );
}
