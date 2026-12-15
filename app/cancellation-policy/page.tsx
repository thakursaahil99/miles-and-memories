import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Cancellation Policy", description: `Cancellation and refund terms for ${site.name} bookings.`, path: "/cancellation-policy" });

export default function CancellationPolicyPage() {
  return (
    <LegalPage
      title="Cancellation Policy"
      path="/cancellation-policy"
      updated="15 December 2026"
      sections={[
        { heading: "How to cancel", body: [`Send your cancellation by WhatsApp to ${site.phone} or by email to ${site.email}. The date we receive it is used to calculate any charges.`] },
        { heading: "Holiday packages (example rates, to be confirmed)", body: ["30 days or more before travel: advance refunded, less any non-refundable hotel or transport costs.", "15 to 29 days before travel: 50% of the package cost is charged.", "Less than 15 days before travel, or no-show: 100% of the package cost is charged."] },
        { heading: "Day tours and cab bookings (example rates, to be confirmed)", body: ["More than 24 hours before pickup: free cancellation.", "Within 24 hours of pickup: the advance is not refunded."] },
        { heading: "Refunds", body: ["Approved refunds are made to the original payment method within 7 to 10 working days."] },
        { heading: "Changes to your dates", body: ["Date changes are free where hotels and transport allow it. Any difference in price is payable or refundable."] },
      ]}
    />
  );
}
