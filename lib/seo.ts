import type { Metadata } from "next";
import { site, siteUrl } from "@/data/site";
import type { SiteImage } from "@/data/types";

/** Social preview image from an Unsplash photo, cropped to 1200x630 */
export function ogImage(image: SiteImage) {
  if (!image.src.startsWith("https://images.unsplash.com/")) return { url: image.src, alt: image.alt };
  const url = new URL(image.src);
  url.searchParams.set("w", "1200");
  url.searchParams.set("h", "630");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("q", "70");
  return { url: url.toString(), width: 1200, height: 630, alt: image.alt };
}

type PageMeta = { title: string; description: string; path: string; image?: SiteImage; absoluteTitle?: boolean };

export function pageMetadata({ title, description, path, image, absoluteTitle }: PageMeta): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${site.name}`,
      description,
      url: path,
      ...(image && { images: [ogImage(image)] }),
    },
  };
}

export function absoluteUrl(path: string) {
  return `${siteUrl}${path}`;
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
