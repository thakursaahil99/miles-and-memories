import { CarFront, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { PackageCard } from "@/components/packages/PackageCard";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { FaqList } from "@/components/ui/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cars, delhiFullDayRates, luxuryNote } from "@/data/cars";
import { getDestination } from "@/data/destinations";
import { faqs } from "@/data/faqs";
import { photos } from "@/data/images";
import { delhiGetawaySlugs, summariesBySlug } from "@/data/packages";
import { whatsappUrl } from "@/lib/enquiry";
import { pageMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";

const lowestRate = Math.min(...Object.values(delhiFullDayRates));

export const metadata = pageMetadata({
  title: `Delhi Local Tours & Cab Hire from ${formatPrice(lowestRate)}`,
  description: `Delhi full day and half day sightseeing by private AC cab from ${formatPrice(lowestRate)} for 8 hours, plus same-day Agra and Mathura-Vrindavan tours and the Golden Triangle. Pickup anywhere in Delhi NCR.`,
  path: "/delhi-local-tours",
  image: photos.indiaGate,
});

const dayTripFaqs = faqs.filter((item) => /car|day|toll|payment/i.test(item.question));

export default function DelhiLocalToursPage() {
  const delhi = getDestination("delhi");
  return (
    <>
      <PageHero
        title={`Explore Delhi Starting at Just ${formatPrice(lowestRate)}`}
        description="A private AC cab with driver for 8 hours. Pickup from your home, hotel, station or airport anywhere in Delhi NCR."
        image={photos.indiaGate}
        crumbs={[{ name: "Delhi Local Tours", path: "/delhi-local-tours" }]}
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="#car-rates" variant="light" size="lg">
            <CarFront className="size-5" aria-hidden /> See car rates
          </Button>
          <PlanTripButton size="lg" variant="outline-light" prefill={{ destination: "Delhi Local", need: "Car/Taxi Only" }}>
            Get A Quote
          </PlanTripButton>
        </div>
      </PageHero>

      <section aria-labelledby="tours" className="container-page section">
        <SectionHeading id="tours" title="Day tours and short breaks from Delhi" description="Choose a ready-made route, or tell us your own list of stops." />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {summariesBySlug(delhiGetawaySlugs).map((item, index) => (
            <li key={item.slug}>
              <Reveal index={index % 3} className="h-full">
                <PackageCard item={item} viewLabel="View Details" />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section id="car-rates" aria-labelledby="rates" className="scroll-mt-24 bg-faded">
        <div className="container-page section">
          <SectionHeading
            id="rates"
            title="Car options and full day rates"
            description="Delhi local, 8 hours, for the whole car. Every car is air-conditioned and comes with a driver."
          />
          <ul className="grid gap-3 sm:hidden">
            {cars.map((car) => {
              const rate = delhiFullDayRates[car.name];
              return (
                <li key={car.name} className="card flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <p className="font-semibold">{car.name}</p>
                    <p className="text-sm text-muted">{car.examples}, {car.seats} seats</p>
                    <p className="mt-1 font-semibold text-crimson">{rate ? formatPrice(rate) : "On request"}</p>
                  </div>
                  <PlanTripButton
                    size="sm"
                    variant="secondary"
                    aria-label={`Book a ${car.name} for a Delhi tour`}
                    prefill={{ packageName: "Delhi Local Cab (8 hrs)", vehicle: `${car.name} (${car.examples})`, destination: "Delhi Local", need: "Car/Taxi Only" }}
                  >
                    Book
                  </PlanTripButton>
                </li>
              );
            })}
          </ul>
          <div className="card relative hidden overflow-x-auto sm:block">
            <table className="w-full min-w-[40rem] text-left text-sm md:text-base">
              <caption className="sr-only">Car options for Delhi local tours, with seats and full day rates</caption>
              <thead className="border-b border-line bg-blush/60 text-xs tracking-wide text-muted uppercase">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Car</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Seats</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Luggage</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold md:table-cell">Best for</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Full day (8 hrs)</th>
                  <th scope="col" className="px-5 py-4"><span className="sr-only">Book</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {cars.map((car) => {
                  const rate = delhiFullDayRates[car.name];
                  return (
                    <tr key={car.name}>
                      <th scope="row" className="px-5 py-4 font-normal">
                        <span className="block font-semibold">{car.name}</span>
                        <span className="text-sm text-muted">{car.examples}</span>
                      </th>
                      <td className="px-5 py-4">{car.seats}</td>
                      <td className="px-5 py-4 text-muted">{car.luggage}</td>
                      <td className="hidden px-5 py-4 text-muted md:table-cell">{car.bestFor}</td>
                      <td className="px-5 py-4 font-semibold whitespace-nowrap text-crimson">{rate ? formatPrice(rate) : "On request"}</td>
                      <td className="px-5 py-4 text-right">
                        <PlanTripButton
                          size="sm"
                          variant="secondary"
                          aria-label={`Book a ${car.name} for a Delhi tour`}
                          prefill={{ packageName: "Delhi Local Cab (8 hrs)", vehicle: `${car.name} (${car.examples})`, destination: "Delhi Local", need: "Car/Taxi Only" }}
                        >
                          Book
                        </PlanTripButton>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">
            {luxuryNote} Extra hours, outstation trips, night charges and state taxes are quoted separately.
          </p>
          <Button href={whatsappUrl("Hi! I'd like to book a cab for a Delhi local tour.")} variant="whatsapp" className="mt-6">
            <WhatsAppIcon className="size-5" /> Book a cab on WhatsApp
          </Button>
        </div>
      </section>

      {delhi && (
        <section aria-labelledby="see" className="container-page section">
          <SectionHeading id="see" title="What you can see in a day" description={delhi.intro} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {delhi.attractions.map((place) => (
              <li key={place.name} className="card p-5">
                <MapPin className="size-5 text-brand" aria-hidden />
                <h3 className="mt-3 font-sans font-semibold">{place.name}</h3>
                <p className="mt-1 text-sm text-muted">{place.desc}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Clock className="size-4 text-brand" aria-hidden /> Best months: {delhi.bestTime}. Many monuments are closed on Mondays, so we plan around it.
          </p>
        </section>
      )}

      <section aria-labelledby="day-faq" className="bg-white">
        <div className="container-page section grid gap-8 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
          <h2 id="day-faq" className="text-[1.85rem] font-bold md:text-[2.5rem]">Day trip questions</h2>
          <FaqList items={dayTripFaqs} name="delhi-faq" />
        </div>
      </section>

      <CtaBand title="Your Delhi day, sorted" text="Tell us your pickup point and the car you'd like. We'll confirm in minutes." prefill={{ destination: "Delhi Local", need: "Car/Taxi Only" }} />
    </>
  );
}
