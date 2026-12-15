"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { usePlanner } from "@/components/planner/PlannerProvider";
import { photos } from "@/data/images";
import type { SiteImage, TravelStyle } from "@/data/types";

const styles: { style: TravelStyle; title: string; text: string; image: SiteImage }[] = [
  { style: "solo", title: "Solo", text: "Go at your own pace, with our team a call away.", image: photos.soloHiker },
  { style: "couple", title: "Couple & Honeymoon", text: "Private cars, quiet stays and small surprises.", image: photos.couple },
  { style: "family", title: "Family", text: "Easy days that suit children and grandparents.", image: photos.family },
  { style: "friends", title: "Friends & Group", text: "One plan for everyone. No more 60-message chats.", image: photos.groupRow },
];

export function TravelStyles() {
  const openPlanner = usePlanner();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {styles.map((item) => (
        <li key={item.style}>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => openPlanner({ travelStyle: item.style })}
            className="group relative flex h-56 w-full flex-col justify-end overflow-hidden rounded-2xl p-5 text-left text-white shadow-card sm:h-72 lg:h-96"
          >
            <Image
              src={item.image.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-[linear-gradient(180deg,rgb(31_26_23/0.05)_25%,rgb(60_12_26/0.9)_100%)]" />
            <span className="relative font-heading text-2xl font-semibold">{item.title}</span>
            <span className="relative mt-1.5 text-sm text-white/90">{item.text}</span>
            <span className="relative mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
              Start planning
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
