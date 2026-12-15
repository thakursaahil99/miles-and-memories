"use client";

import { usePlanner, type PlannerPrefill } from "@/components/planner/PlannerProvider";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { whatsappUrl } from "@/lib/enquiry";
import { formatPrice } from "@/lib/utils";

/** Replaces the site-wide bottom bar on package pages (mobile and tablet). */
export function MobileQuoteBar({ price, unit, prefill }: { price: number | null; unit: string; prefill: PlannerPrefill }) {
  const openPlanner = usePlanner();
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-line bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgb(31_26_23/0.1)] lg:hidden">
      <div className="min-w-0 flex-1">
        {price === null ? (
          <p className="font-semibold text-crimson">Custom quote</p>
        ) : (
          <>
            <p className="text-xs text-muted">Starting from</p>
            <p className="leading-tight font-semibold text-crimson">
              {formatPrice(price)} <span className="text-xs font-normal text-muted">{unit}</span>
            </p>
          </>
        )}
      </div>
      <a
        href={whatsappUrl(`Hi! I'm interested in the ${prefill.packageName} package.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ask about this package on WhatsApp"
        className="grid size-12 shrink-0 place-items-center rounded-full bg-whatsapp text-white"
      >
        <WhatsAppIcon className="size-6" />
      </a>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => openPlanner(prefill)}
        className="bg-button min-h-12 shrink-0 rounded-full px-6 font-semibold text-white"
      >
        Get Quote
      </button>
    </div>
  );
}
