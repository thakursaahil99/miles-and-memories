import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: `How ${site.name} collects and uses your information.`, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="15 December 2026"
      sections={[
        { heading: "What we collect", body: [`When you send an enquiry we receive the details you enter: your name, phone number, optional email, travel dates, destinations and any message. ${site.name} does not ask for payment details on this website.`] },
        { heading: "How we use it", body: ["We use your details only to reply to your enquiry, plan and book your trip, and contact you about that trip. We do not sell your information."] },
        { heading: "Who we share it with", body: ["To deliver your trip we share the necessary details with the hotels, drivers and activity operators involved. Enquiries sent through WhatsApp are also subject to WhatsApp's own privacy policy."] },
        { heading: "How long we keep it", body: ["We keep enquiry and booking records for as long as needed for your trip and to meet legal and accounting requirements, then delete them."] },
        { heading: "Your choices", body: [`You can ask us to correct or delete your information at any time by writing to ${site.email} or calling ${site.phone}.`] },
      ]}
    />
  );
}
