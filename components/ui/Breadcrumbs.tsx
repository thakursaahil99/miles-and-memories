import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <JsonLd data={breadcrumbSchema(all)} />
      <ol className="flex flex-wrap items-center gap-1">
        {all.map((item, index) => {
          const last = index === all.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={light ? "text-white" : "text-ink"}>{item.name}</span>
              ) : (
                <>
                  <Link href={item.path} className={cn("hover:underline", light ? "text-white/85" : "text-muted")}>{item.name}</Link>
                  <ChevronRight className={cn("size-3.5", light ? "text-white/70" : "text-muted")} aria-hidden />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
