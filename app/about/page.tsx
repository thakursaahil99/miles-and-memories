import Image from "next/image";
import { reasons } from "@/data/reasons";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";
import { Counter } from "@/components/ui/Counter";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { photos } from "@/data/images";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description: `${site.name} is a Delhi NCR travel agency planning day trips, car rentals and customised holidays for solo travellers, couples, families and groups.`,
  path: "/about",
  image: photos.map,
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Miles & Memories" description={site.tagline} image={photos.friendsSunset} crumbs={[{ name: "About", path: "/about" }]} />

      {/* PLACEHOLDER story: replace with your own words, founding year and team */}
      <section aria-labelledby="story" className="container-page section grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <h2 id="story" className="text-[1.85rem] font-bold md:text-[2.5rem]">A Delhi team that plans trips like they&apos;re our own</h2>
          <div className="mt-5 space-y-4 text-lg text-muted">
            <p>
              We started {site.name} because booking a simple trip from Delhi kept turning into a dozen phone calls, vague
              quotes and surprise charges at the end.
            </p>
            <p>
              So we keep it simple. You tell us who&apos;s travelling and what you&apos;d love to see. We send a clear plan with
              a clear price, change it until it feels right, and stay a phone call away until you&apos;re home.
            </p>
            <p>
              Whether it&apos;s an 8-hour cab around Delhi or a week in Kashmir, every trip gets the same care.
            </p>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-peach shadow-card">
          <Image src={photos.map.src} alt={photos.map.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section aria-label="In numbers" className="bg-faded">
        <dl className="container-page grid grid-cols-2 gap-y-8 py-14 md:grid-cols-4">
          {[
            { value: <Counter value={5000} suffix="+" />, label: "Happy Travellers" },
            { value: <Counter value={50} suffix="+" />, label: "Destinations" },
            { value: "24/7", label: "Support" },
            { value: <Counter value={100} suffix="%" />, label: "Customisable" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse text-center">
              <dt className="mt-1 text-muted">{stat.label}</dt>
              <dd className="font-heading text-4xl font-bold text-crimson md:text-5xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="promise" className="container-page section">
        <SectionHeading id="promise" title="What we promise every traveller" align="center" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ Icon, title, text }, index) => (
            <li key={title}>
              <Reveal index={index % 3} className="card h-full p-6">
                <Icon className="size-8 text-brand" strokeWidth={1.7} aria-hidden />
                <h3 className="mt-4 font-sans text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
