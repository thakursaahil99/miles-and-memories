"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/data/types";
import { cn } from "@/lib/utils";

/** Only the first photo loads with the page; the others load when their thumbnail is chosen. */
export function Gallery({ images, title }: { images: SiteImage[]; title: string }) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0]));

  const show = (index: number) => {
    setLoaded((prev) => new Set(prev).add(index));
    setActive(index);
  };

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-peach md:aspect-[16/9]">
        {images.map((image, index) =>
          loaded.has(index) ? (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 800px, 100vw"
              aria-hidden={index !== active}
              className={cn("object-cover transition-opacity duration-500", index === active ? "opacity-100" : "opacity-0")}
            />
          ) : null,
        )}
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2 md:gap-3" aria-label={`${title} photos`}>
          {images.map((image, index) => (
            <li key={image.src}>
              <button
                type="button"
                aria-label={`Show photo ${index + 1}: ${image.alt}`}
                aria-pressed={index === active}
                onClick={() => show(index)}
                onPointerEnter={() => setLoaded((prev) => (prev.has(index) ? prev : new Set(prev).add(index)))}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-xl border-2 transition-colors duration-200",
                  index === active ? "border-brand" : "border-transparent opacity-80 hover:opacity-100",
                )}
              >
                <Image src={image.src} alt="" fill sizes="(min-width: 1024px) 190px, 25vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
