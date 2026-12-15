import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FloatingWhatsApp, StickyBottomBar } from "@/components/layout/StickyBottomBar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PlannerProvider } from "@/components/planner/PlannerProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} | Delhi Tours, Car Rental & Holiday Packages`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#9F1239" };

const agencySchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${siteUrl}/#agency`,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  logo: `${siteUrl}/icon.svg`,
  priceRange: "₹₹",
  telephone: site.phoneHref,
  email: site.email,
  address: { "@type": "PostalAddress", addressRegion: "Delhi", addressCountry: "IN" },
  areaServed: ["Delhi NCR", "Himachal Pradesh", "Uttarakhand", "Jammu and Kashmir", "Rajasthan", "Uttar Pradesh"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${poppins.variable}`} data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold"
        >
          Skip to content
        </a>
        <JsonLd data={agencySchema} />
        <MotionProvider>
          <PlannerProvider>
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
            <Footer />
            <StickyBottomBar />
            <FloatingWhatsApp />
          </PlannerProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
