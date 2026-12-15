import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/data/site";
import { defaultWhatsappUrl } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Call or WhatsApp ${site.name} on ${site.phone} to plan a Delhi tour, book a cab or customise a holiday package.`,
  path: "/contact",
});

const channels = [
  { Icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phoneHref}` },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with a travel expert", href: defaultWhatsappUrl, external: true },
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: MapPin, label: "Based in", value: site.area },
  { Icon: Clock, label: "Hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's plan your trip"
        description="Call, WhatsApp or send the form. We usually reply within 30 minutes during the day."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />
      <div className="container-page section grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
        <div>
          <ul className="space-y-3">
            {channels.map(({ Icon, label, value, href, external }) => {
              const inner = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-faded text-crimson">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="font-semibold">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} {...(external && { target: "_blank", rel: "noopener noreferrer" })} className="card card-hover flex items-center gap-4 p-4">
                      {inner}
                    </a>
                  ) : (
                    <div className="card flex items-center gap-4 p-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 overflow-hidden rounded-2xl shadow-card">
            <iframe
              title={`Map of ${site.area}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=11&output=embed`}
              className="block h-72 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <section aria-labelledby="form-title" className="card h-fit p-6 md:p-8">
          <h2 id="form-title" className="text-2xl font-bold md:text-3xl">Send us an enquiry</h2>
          <p className="mt-1 mb-6 text-muted">Your message opens in WhatsApp, ready to send.</p>
          <EnquiryForm source="Contact page" showEmail />
        </section>
      </div>
    </>
  );
}
