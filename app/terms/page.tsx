import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Terms & Conditions", description: `Terms for booking tours, cabs and holidays with ${site.name}.`, path: "/terms" });

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      path="/terms"
      updated="15 December 2026"
      sections={[
        { heading: "Bookings", body: ["A booking is confirmed once we receive the agreed advance and send you a written confirmation. Prices on this website are starting prices and may change with dates, availability, hotel category and group size."] },
        { heading: "Payments", body: ["The advance amount and balance due dates are stated in your booking confirmation. The balance must be paid as agreed before the service starts."] },
        { heading: "Inclusions and exclusions", body: ["Only the services listed as inclusions in your confirmation are covered. Entry tickets, meals, activities and personal expenses are extra unless stated otherwise."] },
        { heading: "Changes and delays", body: ["Weather, road closures, strikes or other events outside our control can change an itinerary. We will always try to offer the closest alternative. Additional costs caused by such events are payable by the traveller."] },
        { heading: "Traveller responsibilities", body: ["Travellers must carry valid ID, follow local rules and the instructions of drivers and activity operators, and tell us about any health conditions relevant to the trip."] },
        { heading: "Contact", body: [`Questions about these terms? Write to ${site.email} or call ${site.phone}.`] },
      ]}
    />
  );
}
