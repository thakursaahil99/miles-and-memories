import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  description?: string;
  /** Link or button shown on the right on wide screens */
  action?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  id?: string;
};

export function SectionHeading({ title, description, action, align = "left", light, id }: Props) {
  const centered = align === "center";
  return (
    <div
      className={cn(
        "mb-8 flex flex-col gap-5 md:mb-11",
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between",
      )}
    >
      <div className="max-w-2xl">
        <h2 id={id} className={cn("text-[1.85rem] font-bold md:text-[2.5rem]", light && "text-white")}>
          {title}
        </h2>
        {description && (
          <p className={cn("mt-3 md:text-lg", light ? "text-white/85" : "text-muted")}>{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
