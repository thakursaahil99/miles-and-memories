import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className="group flex items-center gap-2">
      <svg viewBox="0 0 40 40" className="size-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id={light ? "logo-l" : "logo-d"} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor={light ? "#f97316" : "#9f1239"} />
            <stop offset="1" stopColor={light ? "#f59e0b" : "#f97316"} />
          </linearGradient>
        </defs>
        <path
          d="M4 34c6 4 12-3 9-8s3-9 8-7"
          fill="none" stroke={`url(#${light ? "logo-l" : "logo-d"})`}
          strokeWidth="2.400" strokeLinecap="round" strokeDasharray="0.100 4.600"
        />
        <path
          d="M27 3c-5.200 0-9 3.900-9 8.800C18 18 27 26 27 26s9-8 9-14.200C36 6.900 32.200 3 27 3z"
          fill={`url(#${light ? "logo-l" : "logo-d"})`}
          className="origin-bottom transition-transform duration-300 group-hover:-translate-y-0.5"
        />
        <circle cx="27" cy="11.800" r="3.300" fill={light ? "#1f1a17" : "#fff"} />
      </svg>
      <span
        className={cn(
          "font-heading text-[1.2rem] leading-none font-bold whitespace-nowrap",
          light ? "text-white" : "text-ink",
        )}
      >
        Miles <span className={light ? "text-amber" : "text-brand"}>&amp;</span> Memories
      </span>
    </Link>
  );
}
