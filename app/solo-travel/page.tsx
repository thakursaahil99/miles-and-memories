import { Check, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { photos } from "@/data/images";
import { summariesBySlug } from "@/data/packages";
import { soloTrips } from "@/data/solo";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Solo Travel Packages & Group Trips for Solo Travellers",
  description:
    "Customised solo trips, group departures for solo travellers, backpacking trips, weekend getaways and adventure trips from Delhi, with support throughout your journey.",
  path: "/solo-travel",
  image: photos.soloLake,
});

const safety = [
  "Driver and stay details shared before you leave",
  "Stays chosen for solo guests, in central locations",
  "A team member on call for your whole trip",
  "Women travellers can ask for female-friendly stays and day-time travel plans",
];

export default function SoloTravelPage() {
  return (
    <>
      <PageHero
        title="Solo Travel"
        description="Go on your own terms. Travel completely solo, or join other solo travellers and come home with new friends."
        image={photos.soloLake}
        crumbs={[{ name: "Solo Travel", path: "/solo-travel" }]}
      >
        <PlanTripButton size="lg" variant="light" className="mt-8" prefill={{ travelStyle: "solo" }}>Plan My Solo Trip</PlanTripButton>
      </PageHero>

      <div className="container-page divide-y divide-line">
        {soloTrips.map((trip, index) => (
          <section key={trip.slug} id={trip.slug} aria-labelledby={`${trip.slug}-title`} className="grid scroll-mt-24 items-center gap-8 py-14 md:grid-cols-2 md:gap-14 md:py-20">
            <div className={cn("relative aspect-[4/3] overflow-hidden rounded-2xl bg-peach shadow-card", index % 2 === 1 && "md:order-2")}>
              <Image src={trip.image.src} alt={trip.image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div>
              <h2 id={`${trip.slug}-title`} className="text-3xl font-bold md:text-4xl">{trip.title}</h2>
              <p className="mt-2 font-medium text-crimson">{trip.short}</p>
              <p className="mt-4 text-lg text-muted">{trip.description}</p>
              <p className="mt-4 text-sm"><strong>Good for:</strong> {trip.goodFor}</p>
              <p className="mt-5 text-sm font-semibold">Popular choices</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {summariesBySlug(trip.packageSlugs).map((pkg) => (
                  <li key={pkg.slug}>
                    <Link href={`/packages/${pkg.slug}`} className="inline-flex min-h-10 items-center rounded-full bg-blush px-4 text-sm font-medium text-crimson hover:bg-peach">
                      {pkg.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <PlanTripButton className="mt-7" prefill={{ travelStyle: "solo", need: trip.plannerNeed, packageName: trip.title }} aria-label={`Enquire about ${trip.title}`}>
                Get A Quote
              </PlanTripButton>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="safety" className="bg-faded">
        <div className="container-page section grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-14">
          <div>
            <ShieldCheck className="size-10 text-brand" strokeWidth={1.6} aria-hidden />
            <h2 id="safety" className="mt-4 text-[1.85rem] font-bold md:text-[2.5rem]">Alone, but never on your own</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {safety.map((point) => (
              <li key={point} className="card flex gap-3 p-5">
                <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Your solo story starts here" prefill={{ travelStyle: "solo" }} />
    </>
  );
}
