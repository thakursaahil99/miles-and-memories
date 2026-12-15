import { Suspense } from "react";
import { PackageCard } from "@/components/packages/PackageCard";
import { PackageExplorer } from "@/components/packages/PackageExplorer";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { destinations } from "@/data/destinations";
import { packageSummaries } from "@/data/packages";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Tour Packages from Delhi",
  description:
    "Same-day tours from Delhi and holiday packages to Himachal, Uttarakhand, Kashmir and Rajasthan. Filter by destination, duration, theme and budget, then customise any plan.",
  path: "/packages",
});

export default function PackagesPage() {
  const destinationOptions = destinations.map(({ slug, name }) => ({ slug, name }));
  return (
    <>
      <PageHero
        title="Tour Packages"
        description="Day trips, weekend breaks and full holidays. Every plan here is a starting point: change anything you like."
        crumbs={[{ name: "Tour Packages", path: "/packages" }]}
      />
      <div className="container-page py-10 md:py-14">
        {/* The full list is in the HTML for search engines and slow phones; filters take over once loaded. */}
        <Suspense
          fallback={
            <ul className="grid gap-6 sm:grid-cols-2 lg:ml-[19.5rem] xl:grid-cols-3" aria-label="All packages">
              {packageSummaries.map((item, index) => <li key={item.slug}><PackageCard item={item} priority={index < 3} /></li>)}
            </ul>
          }
        >
          <PackageExplorer items={packageSummaries} destinations={destinationOptions} />
        </Suspense>
      </div>
      <CtaBand title="Didn't find the right fit?" text="Tell us where and when. We'll design a trip around you." />
    </>
  );
}
