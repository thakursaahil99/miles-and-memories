import { Check } from "lucide-react";
import Image from "next/image";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Travel Services: Car Rental, Hotels, Tours & More",
  description:
    "Car rental with driver, customised tour packages, hotel bookings, airport transfers, sightseeing, adventure activities, group tours and honeymoon packages from Delhi NCR.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Services"
        description="Book one thing or the whole trip. Every service comes with the same team, the same number to call, and honest prices."
        crumbs={[{ name: "Services", path: "/services" }]}
      >
        <nav aria-label="Jump to a service" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.slug}>
                <a href={`#${service.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-sunset hover:text-crimson">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="container-page divide-y divide-line">
        {services.map((service, index) => (
          <section key={service.slug} id={service.slug} aria-labelledby={`${service.slug}-title`} className="grid scroll-mt-24 items-center gap-8 py-14 md:grid-cols-2 md:gap-14 md:py-20">
            <div className={cn("relative aspect-[4/3] overflow-hidden rounded-2xl bg-peach shadow-card", index % 2 === 1 && "md:order-2")}>
              <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <ServiceIcon name={service.icon} />
              <h2 id={`${service.slug}-title`} className="mt-5 text-3xl font-bold md:text-4xl">{service.title}</h2>
              <p className="mt-3 text-lg text-muted">{service.description}</p>
              <ul className="mt-6 space-y-3">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <PlanTripButton className="mt-8" prefill={{ need: service.plannerNeed, travelStyle: service.travelStyle }} aria-label={`Get a quote for ${service.title}`}>
                Get A Quote
              </PlanTripButton>
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
