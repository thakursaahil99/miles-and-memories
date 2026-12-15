import { DestinationTile } from "@/components/destinations/DestinationTile";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { destinations } from "@/data/destinations";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Destinations: Himachal, Kashmir, Rajasthan & More",
  description:
    "Travel guides and tour packages for Himachal Pradesh, Uttarakhand, Kashmir, Rajasthan, Delhi, Agra, Jaipur and Mathura-Vrindavan, with distances from Delhi and the best time to visit.",
  path: "/destinations",
});

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        title="Destinations"
        description="From a three-hour drive to a flight into the mountains. Pick a place to see what's there, when to go, and the trips we run."
        crumbs={[{ name: "Destinations", path: "/destinations" }]}
      />
      <div className="container-page section">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((item, index) => (
            <li key={item.slug}>
              <Reveal index={index % 3} className="h-full">
                <DestinationTile item={item} className="min-h-72" />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <CtaBand title="Not sure where to go?" text="Tell us your dates and budget, and we'll suggest the places that fit." />
    </>
  );
}
