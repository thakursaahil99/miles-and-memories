type LoaderProps = { src: string; width: number; quality?: number };

/**
 * Unsplash photos are resized by Unsplash's own free image CDN: fast, and no
 * image-optimisation limits on Vercel. Your own photos in /public are served as they are,
 * so export them at a sensible size (about 1600px wide, under 300 KB) before adding them.
 */
export default function imageLoader({ src, width, quality }: LoaderProps) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 70));
    return url.toString();
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
