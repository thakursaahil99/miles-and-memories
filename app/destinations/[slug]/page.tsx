import { CalendarDays, Clock, MapPin, Route, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DestinationTile } from "@/components/destinations/DestinationTile";
import { PackageCard } from "@/components/packages/PackageCard";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { destinations, getDestination } from "@/data/destinations";
import { packagesForDestination } from "@/data/packages";
import { absoluteUrl, ogImage, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const item = getDestination((await params).slug);
  if (!item) return {};
  const count = packagesForDestination(item.slug).length;
  return pageMetadata({
    title: `${item.name} Tour Packages from Delhi`,
    description: `${item.tagline}. ${count} ${item.name} ${count === 1 ? "package" : "packages"} from Delhi, best time to visit (${item.bestTime.toLowerCase()}), top places and travel time.`,
    path: `/destinations/${item.slug}`,
    image: item.image,
  });
}

export default async function DestinationPage({ params }: Params) {
  const item = getDestination((await params).slug);
  if (!item) notFound();
  const list = packagesForDestination(item.slug);
  const prefill = { destination: item.plannerLabel };

  const facts = [
    { Icon: Route, label: "From Delhi", value: item.distanceKm ? `About ${item.distanceKm} km` : "Right here" },
    { Icon: Clock, label: "Getting there", value: item.travelTime },
    { Icon: CalendarDays, label: "Best time", value: item.bestTime },
    { Icon: Users, label: "Ideal for", value: item.idealFor },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: item.name,
          description: item.intro,
          url: absoluteUrl(`/destinations/${item.slug}`),
          image: ogImage(item.image).url,
          includesAttraction: item.attractions.map((place) => ({ "@type": "TouristAttraction", name: place.name, description: place.desc })),
        }}
      />
      <PageHero
        title={item.name}
        description={item.tagline}
        image={item.image}
        crumbs={[{ name: "Destinations", path: "/destinations" }, { name: item.name, path: `/destinations/${item.slug}` }]}
      >
        <PlanTripButton size="lg" variant="light" className="mt-8" prefill={prefill}>Plan My {item.name} Trip</PlanTripButton>
      </PageHero>

      <section aria-labelledby="about-place" className="container-page section grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h2 id="about-place" className="text-[1.85rem] font-bold md:text-[2.5rem]">About {item.name}</h2>
          <p className="mt-4 text-lg text-muted">{item.intro}</p>
          <h3 className="mt-10 font-sans text-xl font-semibold">Places you shouldn&apos;t miss</h3>
          <ul className="mt-5 grid gap-5 sm:grid-cols-2">
            {item.attractions.map((place) => (
              <li key={place.name} className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-brand" aria-hidden />
                <div>
                  <p className="font-semibold">{place.name}</p>
                  <p className="text-sm text-muted">{place.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <dl className="card h-fit space-y-5 p-6 lg:sticky lg:top-28">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="relative pl-8">
              <dt className="text-xs text-muted">
                <Icon className="absolute top-0.5 left-0 size-5 text-brand" aria-hidden />
                {label}
              </dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="place-packages" className="bg-white">
        <div className="container-page section">
          <SectionHeading id="place-packages" title={`${item.name} packages`} description="Ready-made plans you can change as much as you like." />
          {list.length ? (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((pkg) => <li key={pkg.slug}><PackageCard item={pkg} /></li>)}
            </ul>
          ) : (
            <div className="card p-8 text-center">
              <p className="text-muted">We build {item.name} trips to order. Tell us your dates and we&apos;ll send a plan.</p>
              <PlanTripButton className="mt-5" prefill={prefill} />
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="more-places" className="container-page section">
        <SectionHeading id="more-places" title="More places to explore" />
        <ul className="grid gap-5 sm:grid-cols-3">
          {destinations.filter((other) => other.slug !== item.slug).slice(0, 3).map((other) => (
            <li key={other.slug}><DestinationTile item={other} /></li>
          ))}
        </ul>
      </section>

      <CtaBand title={`Ready for ${item.name}?`} prefill={prefill} />
    </>
  );
}
