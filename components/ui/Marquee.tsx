import type { ReactNode } from "react";

/** Endless horizontal strip. Pauses on hover and becomes a normal scroll strip with reduced motion. */
export function Marquee({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="marquee overflow-hidden" role="group" aria-label={label}>
      <div className="anim-marquee flex w-max">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
