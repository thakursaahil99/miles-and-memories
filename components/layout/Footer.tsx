import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { destinations } from "@/data/destinations";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "Tour Packages", href: "/packages" },
  { label: "Delhi Local Tours", href: "/delhi-local-tours" },
  { label: "Solo Travel", href: "/solo-travel" },
  { label: "Destinations", href: "/destinations" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const policies = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cancellation Policy", href: "/cancellation-policy" },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
];

const linkClass = "inline-flex min-h-9 items-center text-sm text-white/75 hover:text-white";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="h-1 bg-primary" aria-hidden />
      <div className="container-page grid gap-x-8 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr_1.2fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs font-heading text-lg leading-snug text-white/85 italic">{site.tagline}</p>
          <ul className="mt-5 flex gap-2">
            {socials.filter((item) => item.href).map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-brand"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <FooterColumn title="Quick links" links={quickLinks} />
        <FooterColumn
          title="Destinations"
          links={destinations.map((item) => ({ label: item.name, href: `/destinations/${item.slug}` }))}
        />
        <FooterColumn
          title="Services"
          links={services.map((item) => ({ label: item.title, href: `/services#${item.slug}` }))}
        />
        <div>
          <h2 className="font-sans text-sm font-semibold">Talk to us</h2>
          <ul className="mt-3 space-y-1">
            <ContactLine icon={<Phone className="size-4" />}>
              <a href={`tel:${site.phoneHref}`} className={linkClass}>{site.phone}</a>
            </ContactLine>
            <ContactLine icon={<Mail className="size-4" />}>
              <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
            </ContactLine>
            <ContactLine icon={<MapPin className="size-4" />}>
              <span className="inline-flex min-h-9 items-center text-sm text-white/75">{site.area}</span>
            </ContactLine>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pb-20 lg:pb-0">
        <div className="container-page flex flex-col gap-2 py-5 text-sm text-white/65 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5">
            {policies.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-sans text-sm font-semibold">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function ContactLine({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <li className="flex items-center gap-2.5">
      <span className="text-amber" aria-hidden>{icon}</span>
      {children}
    </li>
  );
}
