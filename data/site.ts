/**
 * Brand and contact details. Change them here and the whole site updates:
 * header, footer, call buttons, WhatsApp links, forms and SEO data.
 */
export const site = {
  name: "Miles & Memories",
  tagline: "Every mile tells a story, every journey makes a memory.",
  description:
    "Delhi NCR based travel agency for same-day tours, car rentals and customised holiday packages across Himachal, Uttarakhand, Kashmir and Rajasthan.",

  /** Shown on the site */
  phone: "+91 82194 76767",
  /** Used in tel: links. Country code, digits only after the + */
  phoneHref: "+918219476767",
  /** Used in wa.me links. Country code and number, digits only */
  whatsapp: "918219476767",
  email: "info@milesandmemories.in",

  area: "Delhi NCR, India",
  hours: "Open every day, 24/7 support on trips",
  /** Any place or address Google Maps can find */
  mapQuery: "New Delhi, Delhi, India",

  /** PLACEHOLDER links: replace with your real profiles, or set to "" to hide the icon */
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
} as const;

/** Live URL for SEO links. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is connected. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://www.milesandmemories.in")
).replace(/\/$/, "");
