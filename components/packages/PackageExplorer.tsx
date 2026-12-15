"use client";

import { AnimatePresence, m } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, useTransition, type ReactNode } from "react";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { buttonClass } from "@/components/ui/Button";
import type { PackageSummary } from "@/data/types";
import {
  durationFilters, filterKeys, filterPackages, priceFilters, readFilters, sortOptions, themeFilters,
  type PackageFilters,
} from "@/lib/package-filters";
import { travelStyles } from "@/lib/planner-options";
import { useDialog } from "@/lib/use-dialog";
import { cn } from "@/lib/utils";
import { PackageCard } from "./PackageCard";

type Props = {
  items: PackageSummary[];
  destinations: { slug: string; name: string }[];
};

/** Filters live in the URL, so a filtered list can be bookmarked or shared on WhatsApp. */
export function PackageExplorer({ items, destinations }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const filters = readFilters(params);
  const results = filterPackages([...items], filters);
  const activeCount = filterKeys.filter((key) => key !== "sort" && filters[key]).length;

  const update = (key: keyof PackageFilters, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const query = next.toString();
    startTransition(() => router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false }));
  };

  const clearAll = () => startTransition(() => router.replace(pathname, { scroll: false }));

  const panel = (
    <FilterPanel filters={filters} destinations={destinations} update={update} />
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_1fr] lg:gap-10">
      <aside className="hidden lg:block" aria-label="Filters">
        <div className="sticky top-28">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-sans text-lg font-semibold">Filters</h2>
            {activeCount > 0 && (
              <button type="button" onClick={clearAll} className="min-h-11 text-sm font-semibold text-crimson underline underline-offset-4">
                Clear all
              </button>
            )}
          </div>
          {panel}
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-muted" role="status">
            <strong className="text-ink">{results.length}</strong> {results.length === 1 ? "package" : "packages"} found
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setDrawerOpen(true)}
              className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-semibold lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden />
              Filters
              {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-crimson text-xs text-white">{activeCount}</span>}
            </button>
            <label htmlFor="sort" className="sr-only">Sort packages</label>
            <select
              id="sort"
              value={filters.sort || "popular"}
              onChange={(event) => update("sort", event.target.value === "popular" ? "" : event.target.value)}
              className="field min-h-11 w-auto rounded-full py-2 pr-9 text-sm"
            >
              {sortOptions.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
            </select>
          </div>
        </div>

        <h2 className="sr-only">Matching packages</h2>
        {results.length ? (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {results.map((item, index) => (
                <m.li
                  key={item.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                >
                  <PackageCard item={item} priority={index < 3} sizes="(min-width: 1280px) 330px, (min-width: 640px) 50vw, 100vw" />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <div className="card px-6 py-14 text-center">
            <p className="font-heading text-2xl font-semibold">Nothing matches all of those filters</p>
            <p className="mx-auto mt-2 max-w-md text-muted">
              Try removing a filter, or tell us what you have in mind. Almost every trip we run is custom made.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={clearAll} className={buttonClass("secondary")}>Clear filters</button>
              <PlanTripButton>Plan a Custom Trip</PlanTripButton>
            </div>
          </div>
        )}
      </div>

      <FilterDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} count={results.length} onClear={clearAll} activeCount={activeCount}>
        {panel}
      </FilterDrawer>
    </div>
  );
}

function FilterPanel({
  filters, destinations, update,
}: { filters: PackageFilters; destinations: { slug: string; name: string }[]; update: (key: keyof PackageFilters, value: string) => void }) {
  return (
    <div className="space-y-6">
      <FilterGroup title="Destination" name="destination" value={filters.destination} update={update}
        options={destinations.map((item) => ({ value: item.slug, label: item.name }))} />
      <FilterGroup title="Duration" name="duration" value={filters.duration} update={update}
        options={durationFilters.map((item) => ({ value: item.value, label: item.label }))} />
      <FilterGroup title="Theme" name="theme" value={filters.theme} update={update}
        options={themeFilters.map((item) => ({ value: item, label: item }))} chips />
      <FilterGroup title="Travelling as" name="type" value={filters.type} update={update}
        options={travelStyles.map((item) => ({ value: item.value, label: item.label }))} chips />
      <FilterGroup title="Price per person or car" name="price" value={filters.price} update={update}
        options={priceFilters.map((item) => ({ value: item.value, label: item.label }))} />
    </div>
  );
}

function FilterGroup({
  title, name, value, options, update, chips,
}: {
  title: string;
  name: keyof PackageFilters;
  value: string;
  options: { value: string; label: string }[];
  update: (key: keyof PackageFilters, value: string) => void;
  chips?: boolean;
}) {
  const all = [{ value: "", label: "Any" }, ...options];
  return (
    <fieldset className="border-b border-line pb-6 last:border-0">
      <legend className="mb-3 text-sm font-semibold">{title}</legend>
      <div className={cn(chips ? "flex flex-wrap gap-2" : "grid gap-0.5")}>
        {all.map((option) => {
          const checked = value === option.value;
          return (
            <label
              key={option.value || "any"}
              className={cn(
                "has-focus-visible:outline-3 has-focus-visible:outline-amber",
                chips
                  ? cn("inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm transition-colors duration-200",
                      checked ? "border-crimson bg-crimson text-white" : "border-line bg-white hover:border-sunset")
                  : cn("flex min-h-10 items-center gap-3 rounded-lg px-2 text-sm hover:bg-blush", checked && "font-semibold text-crimson"),
              )}
            >
              <input
                type="radio"
                name={`filter-${name}`}
                checked={checked}
                onChange={() => update(name, option.value)}
                className={chips ? "sr-only" : "size-4 accent-[#dc2626]"}
              />
              {option.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function FilterDrawer({
  open, onClose, count, onClear, activeCount, children,
}: { open: boolean; onClose: () => void; count: number; onClear: () => void; activeCount: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, open, onClose);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex h-dvh items-end lg:hidden">
          <m.div className="absolute inset-0 bg-ink/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
            tabIndex={-1}
            className="relative flex max-h-[88dvh] w-full flex-col rounded-t-3xl bg-white outline-none"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-2">
              <h2 className="font-sans text-lg font-semibold">Filters</h2>
              <button type="button" aria-label="Close filters" onClick={onClose} className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-blush">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">{children}</div>
            <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button type="button" onClick={onClear} disabled={!activeCount} className={buttonClass("secondary", "md", "disabled:opacity-50")}>
                Clear all
              </button>
              <button type="button" onClick={onClose} className={buttonClass("primary")}>
                Show {count}
              </button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
