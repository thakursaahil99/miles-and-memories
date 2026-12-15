import { CarFront, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { DestinationTile } from "@/components/destinations/DestinationTile";
import { Reveal } from "@/components/motion/Reveal";
import { PackageCard } from "@/components/packages/PackageCard";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Button } from "@/components/ui/Button";
import { Carousel } from "@/components/ui/Carousel";
import { Counter } from "@/components/ui/Counter";
import { FaqList } from "@/components/ui/FaqList";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { destinations } from "@/data/destinations";
import { faqs } from "@/data/faqs";
import { photos } from "@/data/images";
import { delhiGetawaySlugs, getPackage, packageSummaries, summariesBySlug } from "@/data/packages";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { soloTrips } from "@/data/solo";
import { testimonials } from "@/data/testimonials";
import { reasons } from "@/data/reasons";
import { cn, formatPrice } from "@/lib/utils";
import { HeroSlider } from "./HeroSlider";
import { PopularPackages } from "./PopularPackages";
import { SearchCard } from "./SearchCard";
import { TravelStyles } from "./TravelStyles";

const heroSlides = [
  { ...photos.taj, place: "Taj Mahal, Agra" },
  { ...photos.snowRidge, place: "Himachal Pradesh" },
  { ...photos.dalLake, place: "Dal Lake, Kashmir" },
  { ...photos.amberFort, place: "Amber Fort, Jaipur" },
];

export function Hero() {
  return (
    <>
      <section className="relative isolate flex min-h-[36rem] items-center overflow-hidden pt-14 pb-44 text-white md:min-h-[42rem] md:pb-40">
        <HeroSlider slides={heroSlides} />
        <div className="container-page">
          <h1 className="max-w-3xl text-[2.6rem] leading-[1.08] font-bold sm:text-6xl lg:text-7xl">
            Every mile tells a story
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/90 md:text-xl">
            {site.tagline} Day trips from Delhi, and holidays across the hills, lakes and deserts of North India.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PlanTripButton size="lg" />
            <Button href="/packages" variant="outline-light" size="lg">Explore Packages</Button>
          </div>
        </div>
      </section>
      <div className="container-page relative z-10 -mt-24 md:-mt-16">
        <SearchCard />
      </div>
    </>
  );
}

export function TrustStrip() {
  const stats = [
    { value: <Counter value={5000} suffix="+" />, label: "Happy Travellers" },
    { value: <Counter value={50} suffix="+" />, label: "Destinations" },
    { value: "24/7", label: "Support" },
    { value: <Counter value={100} suffix="%" />, label: "Customisable" },
  ];
  return (
    <section aria-label="Why travellers trust us" className="container-page py-12 md:py-16">
      <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:divide-x md:divide-line">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse text-center">
            <dt className="mt-1 text-sm text-muted md:text-base">{stat.label}</dt>
            <dd className="font-heading text-4xl font-bold text-crimson md:text-5xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function DelhiGetaways() {
  const fullDay = getPackage("delhi-full-day-tour");
  return (
    <section aria-labelledby="getaways" className="bg-faded">
      <div className="container-page section">
        <SectionHeading
          id="getaways"
          title="Quick Delhi Getaways"
          description="A free day is enough to make a memory. Pick a tour and we'll send the car to your door."
          action={<Button href="/delhi-local-tours" variant="secondary">See all Delhi tours</Button>}
        />
        {fullDay?.price && (
          <Reveal className="mb-8">
            <div className="card relative isolate grid overflow-hidden bg-primary md:grid-cols-[1.3fr_1fr]">
              <div className="p-6 text-white md:p-10">
                <h3 className="text-2xl font-bold md:text-4xl">
                  Explore Delhi Starting at Just {formatPrice(fullDay.price)}
                </h3>
                <p className="mt-3 max-w-md text-white">
                  A private AC cab with driver for the full day ({fullDay.duration}). Pick a hatchback, sedan, SUV, Innova or Innova Crysta.
                </p>
                <Button href={`/packages/${fullDay.slug}#cars`} variant="light" className="mt-6">
                  <CarFront className="size-4" aria-hidden /> Choose Your Car
                </Button>
              </div>
              <div className="relative hidden md:block">
                <Image src={photos.rajpath.src} alt={photos.rajpath.alt} fill sizes="(min-width: 768px) 40vw, 1px" className="object-cover" />
              </div>
            </div>
          </Reveal>
        )}
        <Carousel label="Delhi day trips and short breaks">
          {summariesBySlug(delhiGetawaySlugs).map((item) => (
            <li key={item.slug} className="w-[min(20.5rem,84vw)] shrink-0 snap-start">
              <PackageCard item={item} viewLabel="View Details" sizes="330px" />
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section aria-labelledby="services" className="relative isolate overflow-hidden">
      <RouteLine />
      <div className="container-page section">
        <SectionHeading
          id="services"
          title="Every mile, taken care of"
          description="Just a cab, just a hotel, or the whole journey. Take only what you need."
          align="center"
        />
        {/* Flex with centring keeps the last row tidy whatever the number of services */}
        <ul className="flex flex-wrap justify-center gap-4 md:gap-6">
          {services.map((service, index) => (
            <li key={service.slug} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]">
              <Reveal index={index % 3} className="h-full">
                <ServiceCard service={service} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Slow-moving dotted travel route behind the services grid */
function RouteLine() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      aria-hidden="true"
    >
      <path
        d="M-40 720C160 860 300 640 250 470S380 160 620 230s190 330 420 330 170-300 290-400 150-60 190-40"
        fill="none"
        className="anim-route stroke-sunset/55"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PackagesSection() {
  return (
    <section aria-labelledby="popular" className="bg-white">
      <div className="container-page section">
        <SectionHeading
          id="popular"
          title="Popular Packages"
          description="Journeys our travellers keep talking about. Change any of them as much as you like."
          action={<Button href="/packages" variant="secondary">View all packages</Button>}
        />
        <PopularPackages items={packageSummaries} />
      </div>
    </section>
  );
}

const tileSpans = [
  "md:col-span-2 md:min-h-72", "md:min-h-72", "md:min-h-72",
  "md:min-h-72", "md:min-h-72", "md:col-span-2 md:min-h-72",
  "md:col-span-2 md:min-h-72", "md:col-span-2 md:min-h-72",
];

export function DestinationsSection() {
  return (
    <section aria-labelledby="destinations">
      <div className="container-page section">
        <SectionHeading
          id="destinations"
          title="Where will your miles take you?"
          description="Eight favourites, from a two-hour drive to a flight into the mountains."
          action={<Button href="/destinations" variant="secondary">All destinations</Button>}
        />
        <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
          {destinations.map((item, index) => (
            <li key={item.slug} className={cn(tileSpans[index])}>
              <DestinationTile item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TravelStyleSection() {
  return (
    <section aria-labelledby="styles" className="bg-white">
      <div className="container-page section">
        <SectionHeading
          id="styles"
          title="Plan by Travel Style"
          description="Every journey tells a different story. Tell us who's coming and we'll take it from there."
        />
        <TravelStyles />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">Travelling solo?</h3>
            <p className="mt-3 text-muted">
              Go completely on your own, or join other solo travellers and make friends on the way.
            </p>
            <Button href="/solo-travel" variant="secondary" className="mt-5">See solo trips</Button>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {soloTrips.map((trip) => (
              <li key={trip.slug} className="border-t border-line py-4">
                <a href={`/solo-travel#${trip.slug}`} className="group block">
                  <span className="font-semibold group-hover:text-crimson">{trip.title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{trip.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}


export function WhyChooseUs() {
  return (
    <section aria-labelledby="why">
      <div className="container-page section grid gap-10 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="why" className="text-[1.85rem] font-bold md:text-[2.5rem]">Why travel with {site.name}</h2>
          <p className="mt-3 text-muted md:text-lg">
            We&apos;re a Delhi NCR team. We look after every mile so you can focus on the memories.
          </p>
        </div>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {reasons.map(({ Icon, title, text }, index) => (
            <li key={title}>
              <Reveal index={index % 2} className="flex gap-4">
                <Icon className="mt-1 size-7 shrink-0 text-brand" strokeWidth={1.7} aria-hidden />
                <div>
                  <h3 className="font-sans text-lg font-semibold">{title}</h3>
                  <p className="mt-1 text-muted">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const marqueePlaces = [
  "Agra", "Manali", "Srinagar", "Jaipur", "Rishikesh", "Udaipur", "Shimla", "Gulmarg", "Vrindavan",
  "Jaisalmer", "Mussoorie", "Dharamshala", "Pahalgam", "Bir Billing", "Dalhousie", "Pushkar",
];

export function DestinationMarquee() {
  return (
    <div className="border-y border-line bg-white py-6">
      <Marquee label="Places we travel to">
        {marqueePlaces.map((place) => (
          <span key={place} className="flex items-center gap-2.5 px-6 font-heading text-xl whitespace-nowrap text-ink/80 md:text-2xl">
            <MapPin className="size-5 text-sunset" aria-hidden />
            {place}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

export function TestimonialsSection() {
  return (
    <section aria-labelledby="reviews" className="bg-faded">
      <div className="container-page section">
        <SectionHeading id="reviews" title="Stories from the road" description="What travellers remember after the trip is over." />
        {/* SAMPLE reviews: replace the entries in data/testimonials.ts with real ones before launch */}
        <Carousel label="Traveller reviews">
          {testimonials.map((item) => (
            <li key={item.quote} className="w-[min(25rem,86vw)] shrink-0 snap-start">
              <figure className="card flex h-full flex-col p-6 md:p-7">
                <div className="flex gap-0.5" role="img" aria-label={`Rated ${item.rating} out of 5`}>
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} aria-hidden className={cn("size-4", index < item.rating ? "fill-amber text-amber" : "text-line")} />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1">{item.quote}</blockquote>
                <figcaption className="mt-5 border-t border-line pt-4 text-sm">
                  <span className="block font-semibold">{item.author}</span>
                  <span className="text-muted">{item.trip}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section aria-labelledby="faq">
      <div className="container-page section grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <div>
          <h2 id="faq" className="text-[1.85rem] font-bold md:text-[2.5rem]">Good to know before you go</h2>
          <p className="mt-3 text-muted md:text-lg">
            Can&apos;t find your answer? Call <a href={`tel:${site.phoneHref}`} className="font-semibold whitespace-nowrap text-crimson underline underline-offset-4">{site.phone}</a>.
          </p>
        </div>
        <FaqList items={faqs} name="home-faq" />
      </div>
    </section>
  );
}
