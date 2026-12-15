import Link from "next/link";
import type { Service } from "@/data/types";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="card gradient-border relative flex h-full items-start gap-4 p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-lift md:p-6">
      <ServiceIcon name={service.icon} />
      <div>
        <h3 className="font-sans text-base font-semibold md:text-lg">
          <Link href={`/services#${service.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {service.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-muted">{service.short}</p>
      </div>
    </article>
  );
}
