import { BedDouble, CalendarDays, Car, Check, Clock, MapPin, Users, X } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Gallery } from "@/components/packages/Gallery";
import { MobileQuoteBar } from "@/components/packages/MobileQuoteBar";
import { PackageCard } from "@/components/packages/PackageCard";
import { Tabs } from "@/components/packages/Tabs";
import { VehicleOptions } from "@/components/packages/VehicleOptions";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { JsonLd } from "@/components/seo/JsonLd";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { FaqList } from "@/components/ui/FaqList";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { getDestination } from "@/data/destinations";
import { commonPackageFaqs } from "@/data/faqs";
import { getPackage, packages, packageSummaries } from "@/data/packages";
import { site } from "@/data/site";
import type { TourPackage } from "@/data/types";
import { whatsappUrl } from "@/lib/enquiry";
import { absoluteUrl, ogImage, pageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return packages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const item = getPackage((await params).slug);
  if (!item) return {};
  const price = item.price ? ` From ${formatPrice(item.price)} ${item.priceUnit}.` : "";
  return pageMetadata({
    title: `${item.title} (${item.duration})`,
    description: `${item.summary}${price} Covers ${item.cities.join(", ")}. Fully customisable, with pickup from Delhi NCR.`,
    path: `/packages/${item.slug}`,
    image: item.images[0],
  });
}

function relatedPackages(item: TourPackage) {
  const score = (other: (typeof packageSummaries)[number]) =>
    other.destinationSlugs.filter((slug) => item.destinationSlugs.includes(slug)).length * 2 +
    other.theme.filter((theme) => item.theme.includes(theme)).length;
  return packageSummaries
    .filter((other) => other.slug !== item.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
}

function tripSchema(item: TourPackage) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: item.title,
    description: item.summary,
    url: absoluteUrl(`/packages/${item.slug}`),
    image: item.images.map((image) => ogImage(image).url),
    touristType: item.bestFor,
    provider: { "@id": absoluteUrl("/#agency") },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: item.itinerary.length,
      itemListElement: item.itinerary.map((day) => ({
        "@type": "ListItem",
        position: day.day,
        item: { "@type": "TouristAttraction", name: `Day ${day.day}: ${day.title}`, description: day.desc },
      })),
    },
    ...(item.price && {
      offers: {
        "@type": "Offer",
        price: item.price,
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: absoluteUrl(`/packages/${item.slug}`),
        description: `Starting price ${item.priceUnit}`,
      },
    }),
  };
}

export default async function PackagePage({ params }: Params) {
  const item = getPackage((await params).slug);
  if (!item) notFound();

  const destination = getDestination(item.destinationSlugs[0]);
  const prefill = { packageName: item.title, need: "Tour Package", destination: destination?.plannerLabel };
  const faqs = [...item.faqs, ...commonPackageFaqs];
  const vehicleNames = item.vehicleOptions?.map((car) =>
    `${car.name} (${car.examples})${car.price ? ` - ${formatPrice(car.price)}` : ""}`,
  );

  const facts = [
    { Icon: Clock, label: "Duration", value: item.duration },
    { Icon: MapPin, label: "Destinations", value: item.cities.join(", ") },
    { Icon: Users, label: "Best for", value: item.bestFor },
    { Icon: Car, label: "Vehicle", value: item.vehicle },
    { Icon: BedDouble, label: "Hotel", value: item.hotelCategory },
  ];

  const tabs = [
    {
      label: "Overview",
      content: (
        <div>
          <p className="text-lg">{item.summary}</p>
          <h3 className="mt-7 font-sans text-lg font-semibold">Highlights</h3>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {item.highlights.map((point) => (
              <li key={point} className="flex gap-2.5">
                <Check className="mt-1 size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />
                {point}
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      label: "Itinerary",
      content: (
        <ol className="relative space-y-7 border-l-2 border-dashed border-sunset/50 pl-7">
          {item.itinerary.map((day) => (
            <li key={day.day} className="relative">
              <span className="absolute top-0 -left-[2.6rem] grid size-8 place-items-center rounded-full bg-primary text-xs font-semibold text-white">
                {day.day}
              </span>
              <p className="text-xs font-semibold tracking-wide text-crimson uppercase">Day {day.day}</p>
              <h3 className="mt-0.5 font-sans text-lg font-semibold">{day.title}</h3>
              <p className="mt-1.5 text-muted">{day.desc}</p>
            </li>
          ))}
        </ol>
      ),
    },
    {
      label: "Inclusions",
      content: (
        <ul className="space-y-3">
          {item.inclusions.map((point) => (
            <li key={point} className="flex gap-2.5">
              <Check className="mt-1 size-4 shrink-0 text-whatsapp" strokeWidth={3} aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: "Exclusions",
      content: (
        <ul className="space-y-3">
          {item.exclusions.map((point) => (
            <li key={point} className="flex gap-2.5">
              <X className="mt-1 size-4 shrink-0 text-brand" strokeWidth={3} aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      ),
    },
    { label: "FAQs", content: <FaqList items={faqs} name="package-faq" /> },
  ];

  return (
    <>
      <JsonLd data={tripSchema(item)} />
      <div className="container-page pt-6 pb-16 md:pt-8 lg:pb-24">
        <Breadcrumbs items={[{ name: "Tour Packages", path: "/packages" }, { name: item.title, path: `/packages/${item.slug}` }]} />

        <div className="mt-5 grid gap-10 lg:grid-cols-[1fr_23rem] lg:gap-12">
          <div className="min-w-0">
            <Gallery images={item.images} title={item.title} />

            <div className="mt-7">
              <div className="flex flex-wrap items-center gap-3 text-sm">
                {item.badge && <span className="rounded-full bg-crimson px-3 py-1 font-semibold text-white">{item.badge}</span>}
                <Rating value={item.rating} />
                <span className="text-muted">{item.destination}</span>
              </div>
              <h1 className="mt-3 text-3xl font-bold md:text-5xl">{item.title}</h1>
            </div>

            <dl className="card mt-7 grid gap-x-6 gap-y-5 p-5 sm:grid-cols-2 md:p-6">
              {facts.map(({ Icon, label, value }) => (
                <div key={label} className="relative pl-8">
                  <dt className="text-xs text-muted">
                    <Icon className="absolute top-0.5 left-0 size-5 text-brand" aria-hidden />
                    {label}
                  </dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
              <div className="relative pl-8">
                <dt className="text-xs text-muted">
                  <CalendarDays className="absolute top-0.5 left-0 size-5 text-brand" aria-hidden />
                  Starting price
                </dt>
                <dd className="font-semibold text-crimson">
                  {item.price ? `${formatPrice(item.price)} ${item.priceUnit}` : "Custom quote"}
                </dd>
              </div>
            </dl>

            {item.vehicleOptions && (
              <section id="cars" aria-labelledby="cars-heading" className="mt-10 scroll-mt-28">
                <h2 id="cars-heading" className="text-2xl font-bold md:text-3xl">Choose your car</h2>
                <p className="mt-2 mb-5 text-muted">
                  Prices are for the whole car{item.durationDays === 1 ? ` for ${item.duration}` : ""}, not per person.
                </p>
                <VehicleOptions options={item.vehicleOptions} packageName={item.title} plannerDestination={destination?.plannerLabel} />
              </section>
            )}

            <div className="mt-10">
              <Tabs tabs={tabs} />
            </div>
          </div>

          <aside aria-labelledby="enquire">
            <div className="card p-5 md:p-6 lg:sticky lg:top-28">
              <h2 id="enquire" className="mb-4 font-sans text-lg font-semibold">Enquire about this trip</h2>
              <Price price={item.price} unit={item.priceUnit} large />
              <p className="mt-1 text-sm text-muted">Tell us your dates and we&apos;ll reply with a final price.</p>
              <div className="mt-5 border-t border-line pt-5">
                <EnquiryForm source="Package page" packageName={item.title} vehicles={vehicleNames} compact submitLabel="Enquire on WhatsApp" />
              </div>
              <p className="mt-4 text-center text-sm text-muted">
                or call <a href={`tel:${site.phoneHref}`} className="font-semibold text-crimson">{site.phone}</a>
              </p>
            </div>
          </aside>
        </div>

        <section aria-labelledby="related" className="mt-16 md:mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="related" className="text-[1.85rem] font-bold md:text-4xl">You may also like</h2>
            <div className="flex flex-wrap gap-3">
              <Button href={whatsappUrl(`Hi! I'd like to customise the ${item.title}.`)} variant="whatsapp" size="sm">
                <WhatsAppIcon className="size-4" /> Customise on WhatsApp
              </Button>
              <PlanTripButton size="sm" variant="secondary" prefill={prefill}>Plan My Trip</PlanTripButton>
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPackages(item).map((other) => (
              <li key={other.slug}><PackageCard item={other} /></li>
            ))}
          </ul>
        </section>
      </div>
      <MobileQuoteBar price={item.price} unit={item.priceUnit} prefill={prefill} />
    </>
  );
}
