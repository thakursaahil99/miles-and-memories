import { Camera, CarFront, Heart, Hotel, MapPin, Plane, Sparkle, Sun, User } from "lucide-react";
import type { ReactNode } from "react";
import type { ServiceIconName } from "@/data/types";
import { cn } from "@/lib/utils";

const icon = "size-8 text-crimson";
const strokeProps = { strokeWidth: 1.7, "aria-hidden": true } as const;

/** Each icon loops its own small CSS animation. All of them stop with reduced motion. */
const icons: Record<ServiceIconName, ReactNode> = {
  car: (
    <>
      <CarFront {...strokeProps} className={cn(icon, "anim-drive -mt-1.5")} />
      <svg viewBox="0 0 48 4" className="absolute bottom-3 w-11" aria-hidden="true">
        <path d="M0 2h48" className="anim-road stroke-sunset" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </>
  ),
  pin: (
    <>
      <MapPin {...strokeProps} className={cn(icon, "anim-pin -mt-1")} />
      <svg viewBox="0 0 24 6" className="absolute bottom-3 w-6" aria-hidden="true">
        <ellipse cx="12" cy="3" rx="8" ry="2.2" className="anim-pin-shadow fill-crimson" />
      </svg>
    </>
  ),
  hotel: <Hotel {...strokeProps} className={cn(icon, "anim-pulse")} />,
  plane: (
    <span className="relative block size-16">
      <svg viewBox="0 0 64 64" className="absolute inset-0" aria-hidden="true">
        <path d="M6 50C22 50 36 36 56 10" fill="none" className="stroke-sunset" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 5" />
      </svg>
      <Plane {...strokeProps} className="anim-plane absolute top-0 left-0 size-6 fill-crimson text-crimson" />
    </span>
  ),
  camera: (
    <>
      <Camera {...strokeProps} className={icon} />
      <Sparkle aria-hidden className="anim-flash absolute top-1.5 right-1.5 size-6 fill-amber text-amber" />
    </>
  ),
  paraglider: (
    <svg viewBox="0 0 32 32" className="anim-float size-9 text-crimson" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 11C6 3 26 3 29 11c-4-2.500-22-2.500-26 0z" className="fill-sunset/25" />
      <path d="M4 11.500 15 22M28 11.500 17 22M11.500 9.700 15.500 22M20.500 9.700 16.500 22" strokeWidth="1.100" />
      <circle cx="16" cy="23.500" r="1.800" fill="currentColor" />
      <path d="M16 25.500v2.500l3 1.500" />
    </svg>
  ),
  group: (
    <span className="flex items-end">
      {[0, 1, 2].map((index) => (
        <User
          key={index}
          {...strokeProps}
          className={cn("anim-pop text-crimson", index === 1 ? "size-8" : "-mx-1.5 size-6")}
          style={{ animationDelay: `${index * 0.28}s` }}
        />
      ))}
    </span>
  ),
  heart: <Heart {...strokeProps} className={cn(icon, "anim-heart fill-brand/20")} />,
  calendar: (
    <span className="relative block h-8 w-8 [perspective:120px]" aria-hidden="true">
      <span className="absolute inset-x-0 top-0 z-10 h-2 rounded-t-md bg-crimson" />
      <span className="absolute inset-x-0 top-2 bottom-0 grid place-items-center rounded-b-md border-2 border-t-0 border-crimson bg-white text-[0.7rem] leading-none font-semibold text-crimson">
        2
      </span>
      <span className="anim-flip absolute inset-x-0 top-2 bottom-0 grid place-items-center rounded-b-md border-2 border-t-0 border-crimson bg-white text-[0.7rem] leading-none font-semibold text-crimson">
        1
      </span>
    </span>
  ),
  sunrise: (
    <span className="relative block size-12 overflow-hidden" aria-hidden="true">
      <Sun {...strokeProps} className="anim-sunrise absolute left-1/2 size-8 -translate-x-1/2 fill-amber/40 text-sunset" />
      <span className="absolute inset-x-0 bottom-2 h-0.5 rounded-full bg-crimson" />
    </span>
  ),
  route: (
    <span className="relative block size-16" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="absolute inset-0">
        <path d="M12 46C20 30 30 44 34 30S48 18 52 16" fill="none" className="stroke-sunset" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 5" />
        <circle cx="12" cy="46" r="3.5" className="fill-crimson" />
        <circle cx="34" cy="30" r="3.5" className="fill-crimson" />
        <circle cx="52" cy="16" r="3.5" className="fill-crimson" />
      </svg>
      <span className="anim-route-dot absolute top-0 left-0 size-2.5 rounded-full bg-amber ring-2 ring-white" />
    </span>
  ),
};

export function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl bg-faded">
      {icons[name]}
    </span>
  );
}
