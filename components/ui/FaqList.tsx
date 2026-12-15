import { Plus } from "lucide-react";
import type { Faq } from "@/data/types";

/** Accordion built on <details>, so it needs no JavaScript. Sharing a `name` keeps one open at a time. */
export function FaqList({ items, name }: { items: Faq[]; name: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} name={name} className="faq-item group">
          <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 font-medium hover:text-crimson">
            {item.question}
            <Plus className="size-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-prose pr-9 pb-5 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
