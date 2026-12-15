"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Accessible tabs. Every panel is in the HTML (hidden when inactive), so search engines read it all. */
export function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % tabs.length,
      ArrowLeft: (active - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    setActive(keys[event.key]);
    refs.current[keys[event.key]]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Package details"
        onKeyDown={onKeyDown}
        className="no-scrollbar sticky top-16 z-20 -mx-5 flex gap-1 overflow-x-auto border-b border-line bg-cream/95 px-5 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            className={cn(
              "relative min-h-12 shrink-0 px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200",
              index === active ? "text-crimson" : "text-muted hover:text-ink",
            )}
          >
            {tab.label}
            <span className={cn("absolute inset-x-3 -bottom-px h-0.5 rounded-full bg-primary transition-opacity duration-300", index === active ? "opacity-100" : "opacity-0")} />
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
          tabIndex={0}
          className="pt-7 outline-none"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
