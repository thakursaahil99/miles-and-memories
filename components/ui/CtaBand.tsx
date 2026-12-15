import { PlanTripButton } from "@/components/planner/PlanTripButton";
import type { PlannerPrefill } from "@/components/planner/PlannerProvider";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { defaultWhatsappUrl } from "@/lib/enquiry";

type Props = { title?: string; text?: string; prefill?: PlannerPrefill };

export function CtaBand({
  title = "Your next memory is just one mile away",
  text = "Answer five quick questions and we'll send you a plan and a price.",
  prefill,
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 h-full w-full" aria-hidden="true">
        <path d="M-20 270c220 60 330-150 560-120s260 160 470 110S1290 20 1470 60" fill="none" className="anim-route stroke-white/40" strokeWidth="4" strokeLinecap="round" />
      </svg>
      <div className="container-page flex flex-col items-center py-16 text-center md:py-24">
        <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">{title}</h2>
        <p className="mt-4 max-w-xl text-lg">{text}</p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <PlanTripButton variant="light" size="lg" prefill={prefill} />
          <Button href={defaultWhatsappUrl} variant="whatsapp" size="lg">
            <WhatsAppIcon className="size-5" /> Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
