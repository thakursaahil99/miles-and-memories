import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "outline-light" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-button text-white shadow-[0_8px_20px_-10px_rgb(159_18_57/0.7)]",
  secondary: "border border-brand bg-white text-crimson hover:bg-blush",
  light: "bg-white text-crimson hover:bg-blush",
  "outline-light": "border border-white/70 text-white hover:bg-white/15",
  whatsapp: "bg-whatsapp text-white hover:bg-[#0b6a39]",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-sm",
  md: "min-h-12 px-6 text-[0.95rem]",
  lg: "min-h-14 px-8 text-base",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-300 active:scale-[0.98]",
    variants[variant],
    sizes[size],
    className,
  );
}

type Shared = { variant?: Variant; size?: Size };
type ButtonProps =
  | (Shared & { href: string } & Omit<ComponentProps<typeof Link>, "href">)
  | (Shared & { href?: undefined } & ComponentProps<"button">);

/** Renders a link when `href` is given, otherwise a button. */
export function Button({ variant, size, className, ...props }: ButtonProps) {
  const classes = buttonClass(variant, size, className);
  if (props.href === undefined) return <button type="button" {...props} className={classes} />;
  if (/^(https?:|tel:|mailto:)/.test(props.href)) {
    const external = props.href.startsWith("http");
    return (
      <a
        href={props.href}
        className={classes}
        aria-label={props["aria-label"]}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {props.children}
      </a>
    );
  }
  return <Link {...props} className={classes} />;
}
