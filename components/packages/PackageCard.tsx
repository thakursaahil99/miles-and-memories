import { Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { Button } from "@/components/ui/Button";
import { Price } from "@/components/ui/Price";
import { Rating } from "@/components/ui/Rating";
import { getDestination } from "@/data/destinations";
import type { PackageSummary } from "@/data/types";

type Props = {
  item: PackageSummary;
  viewLabel?: string;
  sizes?: string;
  /** Load the photo straight away, for cards in the first visible row */
  priority?: boolean;
};

export function PackageCard({
  item,
  viewLabel = "View Package",
  sizes = "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw",
  priority,
}: Props) {
  const multiCity = item.cities.length > 1;
  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-peach">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {item.badge && (
          <span className="absolute top-4 left-0 rounded-r-full bg-crimson py-1.5 pr-4 pl-3.5 text-xs font-semibold text-white">
            {item.badge}
          </span>
        )}
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold">
          <Clock className="size-3.5 text-brand" aria-hidden />
          {item.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold">
            <Link href={`/packages/${item.slug}`} className="after:absolute after:inset-0 hover:text-crimson">
              {item.title}
            </Link>
          </h3>
          <Rating value={item.rating} />
        </div>
        <p className="mt-2.5 flex items-start gap-1.5 text-sm text-muted">
          <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          <span>
            {item.cities.join(" → ")}
            {multiCity && (
              <span className="ml-2 inline-block rounded-full bg-blush px-2 text-xs font-medium whitespace-nowrap text-crimson">
                {item.cities.length} stops
              </span>
            )}
          </span>
        </p>
        <div className="mt-auto pt-5">
          <div className="border-t border-line pt-4">
            <Price price={item.price} unit={item.priceUnit} />
          </div>
          <div className="relative z-10 mt-4 grid grid-cols-2 gap-2.5">
            <Button href={`/packages/${item.slug}`} variant="secondary" size="sm" className="px-2" aria-label={`${viewLabel}: ${item.title}`}>
              {viewLabel}
            </Button>
            <PlanTripButton
              size="sm"
              className="px-2"
              aria-label={`Get a quote for ${item.title}`}
              prefill={{
                packageName: item.title,
                need: "Tour Package",
                destination: getDestination(item.destinationSlugs[0])?.plannerLabel,
              }}
            >
              Get A Quote
            </PlanTripButton>
          </div>
        </div>
      </div>
    </article>
  );
}
