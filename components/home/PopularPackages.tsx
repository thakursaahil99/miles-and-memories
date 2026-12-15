"use client";

import { AnimatePresence, m } from "framer-motion";
import { useState } from "react";
import { PackageCard } from "@/components/packages/PackageCard";
import type { PackageSummary } from "@/data/types";
import { cn } from "@/lib/utils";

type Chip = { label: string; test: (item: PackageSummary) => boolean };

const byDestination = (slug: string) => (item: PackageSummary) => item.destinationSlugs.includes(slug);

const chips: Chip[] = [
  { label: "All", test: () => true },
  { label: "Delhi Local", test: (item) => item.theme.includes("Delhi Local") },
  { label: "Himachal", test: byDestination("himachal-pradesh") },
  { label: "Uttarakhand", test: byDestination("uttarakhand") },
  { label: "Kashmir", test: byDestination("kashmir") },
  { label: "Rajasthan", test: byDestination("rajasthan") },
  { label: "Honeymoon", test: (item) => item.theme.includes("Honeymoon") },
  { label: "Adventure", test: (item) => item.theme.includes("Adventure") },
  { label: "Family", test: (item) => item.theme.includes("Family") },
  { label: "Group", test: (item) => item.theme.includes("Group") },
];

const MAX_SHOWN = 6;

export function PopularPackages({ items }: { items: PackageSummary[] }) {
  const [active, setActive] = useState(0);
  const shown = items.filter(chips[active].test).slice(0, MAX_SHOWN);

  return (
    <>
      <div
        role="group"
        aria-label="Filter packages"
        className="no-scrollbar -mx-5 mb-8 flex gap-2.5 overflow-x-auto px-5 py-1 md:mx-0 md:flex-wrap md:px-0"
      >
        {chips.map((chip, index) => (
          <button
            key={chip.label}
            type="button"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={cn(
              "min-h-11 shrink-0 rounded-full border px-5 text-sm font-medium transition-colors duration-200",
              index === active
                ? "border-crimson bg-crimson text-white"
                : "border-line bg-white hover:border-sunset hover:text-crimson",
            )}
          >
            {chip.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} packages shown</p>
      <ul className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((item) => (
            <m.li
              key={item.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <PackageCard item={item} />
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
