"use client";

import { ClipboardList, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { usePlanner } from "@/components/planner/PlannerProvider";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";
import { defaultWhatsappUrl } from "@/lib/enquiry";

const item = "flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-white";

/** Mobile and tablet only. Package pages show their own quote bar instead. */
export function StickyBottomBar() {
  const openPlanner = usePlanner();
  const pathname = usePathname();
  if (/^\/packages\/.+/.test(pathname)) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 bg-ink pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_rgb(31_26_23/0.14)] lg:hidden">
      <button type="button" aria-haspopup="dialog" onClick={() => openPlanner()} className={`${item} bg-crimson`}>
        <ClipboardList className="size-5" aria-hidden /> Free Quote
      </button>
      <a href={defaultWhatsappUrl} target="_blank" rel="noopener noreferrer" className={`${item} bg-whatsapp`}>
        <WhatsAppIcon className="size-5" /> WhatsApp
      </a>
      <a href={`tel:${site.phoneHref}`} className={`${item} bg-brand`}>
        <Phone className="size-5" aria-hidden /> Call Now
      </a>
    </div>
  );
}

/** Desktop only */
export function FloatingWhatsApp() {
  return (
    <a
      href={defaultWhatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-6 bottom-6 z-30 hidden size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition-transform duration-300 hover:scale-105 lg:grid"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
