"use client";

import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { SiteImage } from "@/data/types";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

export function HeroSlider({ slides }: { slides: (SiteImage & { place: string })[] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  // Only the first photo loads with the page. The rest follow once it is interactive.
  const [loadAll, setLoadAll] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    const timer = setTimeout(() => setLoadAll(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((index) => (index + 1) % slides.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [active, playing, slides.length]);

  return (
    <>
      <div className="absolute inset-0 -z-20 bg-ink">
        {slides.map((slide, index) =>
          index === 0 || loadAll || index === active ? (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={index !== active}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={70}
              className={cn(
                "object-cover transition-opacity duration-1000",
                index === active ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(31_26_23/0.88)_0%,rgb(86_16_36/0.66)_48%,rgb(220_38_38/0.28)_100%)]" />

      <div className="container-page absolute inset-x-0 bottom-28 flex items-center justify-end gap-1 text-white md:bottom-24">
        <span className="mr-2 hidden text-sm sm:block">{slides[active].place}</span>
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show ${slide.place}`}
            aria-current={index === active}
            onClick={() => {
              setActive(index);
              setPlaying(false);
            }}
            className="grid h-11 w-8 place-items-center"
          >
            <span className={cn("h-1.5 rounded-full transition-all duration-300", index === active ? "w-7 bg-amber" : "w-2.5 bg-white/65")} />
          </button>
        ))}
        <button
          type="button"
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying((value) => !value)}
          className="grid size-11 place-items-center"
        >
          {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </button>
      </div>
    </>
  );
}
