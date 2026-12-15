"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";

/** Fades content up once as it scrolls into view. Use `index` to stagger a grid. */
export function Reveal({
  children, index = 0, className,
}: { children: ReactNode; index?: number; className?: string }) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
    >
      {children}
    </m.div>
  );
}
