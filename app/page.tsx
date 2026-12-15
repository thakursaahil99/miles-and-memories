import {
  DelhiGetaways, DestinationMarquee, DestinationsSection, FaqSection, Hero, PackagesSection,
  ServicesSection, TestimonialsSection, TravelStyleSection, TrustStrip, WhyChooseUs,
} from "@/components/home/sections";
import { CtaBand } from "@/components/ui/CtaBand";
import { photos } from "@/data/images";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${site.name} | Delhi Tours, Car Rental & Holiday Packages`,
  absoluteTitle: true,
  description: site.description,
  path: "/",
  image: photos.taj,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DelhiGetaways />
      <ServicesSection />
      <PackagesSection />
      <DestinationsSection />
      <TravelStyleSection />
      <WhyChooseUs />
      <DestinationMarquee />
      <TestimonialsSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
