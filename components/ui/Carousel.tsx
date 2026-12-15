"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Native scroll-snap strip with previous/next buttons. Children should be <li> elements. */
export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const move = (direction: 1 | -1) => {
    const el = ref.current;
    const first = el?.firstElementChild;
    if (el && first) el.scrollBy({ left: direction * (first.clientWidth + 24), behavior: "smooth" });
  };

  const buttonClass =
    "grid size-12 place-items-center rounded-full border border-line bg-white text-crimson transition-colors duration-200 hover:border-sunset disabled:cursor-default disabled:opacity-40 disabled:hover:border-line";

  return (
    <div role="region" aria-label={label}>
      <ul
        ref={ref}
        tabIndex={0}
        aria-label={label}
        onScroll={update}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-1 pb-8 md:-mx-8 md:scroll-px-8 md:gap-6 md:px-8"
      >
        {children}
      </ul>
      <div className="flex justify-end gap-3">
        <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => move(-1)} className={buttonClass}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" aria-label="Next" disabled={edge.end} onClick={() => move(1)} className={buttonClass}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
