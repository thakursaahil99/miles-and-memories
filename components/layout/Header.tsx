"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PlanTripButton } from "@/components/planner/PlanTripButton";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { navigation, type NavItem } from "@/data/navigation";
import { site } from "@/data/site";
import { defaultWhatsappUrl } from "@/lib/enquiry";
import { useDialog } from "@/lib/use-dialog";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
    <header
      className={cn(
        "sticky top-0 z-40 transition-[background-color,box-shadow] duration-300",
        scrolled ? "bg-white/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-white",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 xl:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navigation.map((item) =>
              item.children ? (
                <Dropdown key={item.href} item={item} active={isActive(pathname, item.href)} />
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={navLinkClass(isActive(pathname, item.href))}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 xl:flex">
          <a
            href={`tel:${site.phoneHref}`}
            className="flex items-center gap-2 text-sm font-semibold whitespace-nowrap hover:text-brand"
          >
            <Phone className="size-4 text-brand" aria-hidden />
            {site.phone}
          </a>
          <PlanTripButton size="sm" />
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen(true)}
          className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-blush xl:hidden"
        >
          <Menu className="size-6" aria-hidden />
        </button>
      </div>

    </header>
    {/* Outside the header: its backdrop blur would trap a fixed-position child */}
    <MobileDrawer open={drawerOpen} pathname={pathname} onClose={() => setDrawerOpen(false)} />
    </>
  );
}

function navLinkClass(active: boolean) {
  return cn(
    "flex min-h-11 items-center rounded-full px-3 text-sm font-medium whitespace-nowrap transition-colors duration-200 hover:text-brand",
    active && "text-brand",
  );
}

function Dropdown({ item, active }: { item: NavItem; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  return (
    <li
      ref={ref}
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!ref.current?.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Link href={item.href} aria-current={active ? "page" : undefined} className={cn(navLinkClass(active), "pr-1")}>
        {item.label}
      </Link>
      <button
        type="button"
        aria-label="Show destinations"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="grid size-7 place-items-center rounded-full hover:text-brand"
      >
        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} aria-hidden />
      </button>
      <div className={cn("absolute top-full left-0 pt-2", open ? "block" : "hidden")}>
        <ul className="grid w-[26rem] grid-cols-2 gap-1 rounded-2xl border border-line bg-white p-3 shadow-lift">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm hover:bg-blush hover:text-crimson"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileDrawer({
  open, pathname, onClose,
}: { open: boolean; pathname: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 h-dvh xl:hidden">
          <m.div
            className="absolute inset-0 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <m.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            tabIndex={-1}
            className="absolute inset-y-0 right-0 flex w-[min(21rem,88vw)] flex-col bg-white outline-none"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
              <Logo />
              <button
                type="button"
                aria-label="Close menu"
                onClick={onClose}
                className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-blush"
              >
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-5 py-3">
              <ul>
                {navigation.map((item) => {
                  const active = isActive(pathname, item.href);
                  const linkClass = cn("flex min-h-12 items-center font-medium", active && "text-brand");
                  return (
                    <li key={item.href} className="border-b border-line last:border-0">
                      {item.children ? (
                        <details open={active}>
                          <summary className={cn(linkClass, "list-none justify-between [&::-webkit-details-marker]:hidden")}>
                            {item.label}
                            <ChevronDown className="size-4" aria-hidden />
                          </summary>
                          <ul className="pb-3 pl-3">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link href={child.href} onClick={onClose} className="flex min-h-11 items-center text-[0.95rem] text-muted hover:text-brand">
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : (
                        <Link href={item.href} onClick={onClose} aria-current={active ? "page" : undefined} className={linkClass}>
                          {item.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-line p-5">
              <Button href={`tel:${site.phoneHref}`} variant="secondary" size="sm">
                <Phone className="size-4" aria-hidden /> Call
              </Button>
              <Button href={defaultWhatsappUrl} variant="whatsapp" size="sm">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </Button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
