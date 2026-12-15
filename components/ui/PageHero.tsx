import Image from "next/image";
import type { ReactNode } from "react";
import type { SiteImage } from "@/data/types";
import { Breadcrumbs } from "./Breadcrumbs";

type Props = {
  title: string;
  description?: string;
  image?: SiteImage;
  crumbs: { name: string; path: string }[];
  children?: ReactNode;
};

/** Banner at the top of inner pages: a photo with the brand overlay, or the soft gradient. */
export function PageHero({ title, description, image, crumbs, children }: Props) {
  if (!image) {
    return (
      <section className="bg-faded">
        <div className="container-page py-12 md:py-16">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-5xl">{title}</h1>
          {description && <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={image.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(31_26_23/0.88)_0%,rgb(86_16_36/0.7)_55%,rgb(220_38_38/0.35)_100%)]" />
      <div className="container-page py-16 md:py-24">
        <Breadcrumbs items={crumbs} light />
        <h1 className="mt-4 max-w-3xl text-4xl font-bold md:text-6xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg text-white/90">{description}</p>}
        {children}
      </div>
    </section>
  );
}
