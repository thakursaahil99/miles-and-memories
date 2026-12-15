import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { packages } from "@/data/packages";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/packages", 0.9, "weekly"),
    page("/delhi-local-tours", 0.9, "weekly"),
    page("/services", 0.7),
    page("/destinations", 0.7),
    page("/solo-travel", 0.7),
    page("/about", 0.5),
    page("/contact", 0.6),
    ...packages.map((item) => page(`/packages/${item.slug}`, 0.8)),
    ...destinations.map((item) => page(`/destinations/${item.slug}`, 0.7)),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
    page("/cancellation-policy", 0.2, "yearly"),
  ];
}
