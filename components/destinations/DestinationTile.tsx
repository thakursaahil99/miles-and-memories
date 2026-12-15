import Image from "next/image";
import Link from "next/link";
import { packagesForDestination } from "@/data/packages";
import type { Destination } from "@/data/types";
import { cn } from "@/lib/utils";

export function DestinationTile({ item, className }: { item: Destination; className?: string }) {
  const count = packagesForDestination(item.slug).length;
  return (
    <Link
      href={`/destinations/${item.slug}`}
      className={cn("group relative flex h-full min-h-52 flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-card md:p-5", className)}
    >
      <Image
        src={item.image.src}
        alt={item.image.alt}
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(31_26_23/0)_30%,rgb(31_26_23/0.85)_100%)]" />
      <span className="relative font-heading text-xl font-semibold md:text-2xl">{item.name}</span>
      <span className="relative mt-1 text-sm text-white/90">
        {count} {count === 1 ? "package" : "packages"}
        {item.distanceKm > 0 && `, ${item.distanceKm} km from Delhi`}
      </span>
    </Link>
  );
}
