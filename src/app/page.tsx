import { AboutSection } from "@/components/home/AboutSection";
import { Hero } from "@/components/home/Hero";
import { InfoStrip } from "@/components/home/InfoStrip";
import { OfferSection } from "@/components/home/OfferSection";
import { PharmacistHighlight } from "@/components/home/PharmacistHighlight";
import { RegulatoryInfo } from "@/components/home/RegulatoryInfo";
import { VisitSection } from "@/components/home/VisitSection";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { licences } from "@/data/licences";
import { site } from "@/data/site";

/** Schema.org data so search engines understand the business (rendered inline, no network). */
function PharmacyJsonLd() {
  const dayCodes = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const openingHours = Object.entries(site.hours.schedule).map(
    ([day, w]) => `${dayCodes[Number(day)]} ${w.open}-${w.close}`,
  );
  const data = {
    "@context": "https://schema.org",
    "@type": "Pharmacy",
    name: site.name,
    description: site.description,
    telephone: site.phone.e164,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.full,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    openingHours,
    hasCredential: licences.map((l) => ({
      "@type": "EducationalOccupationalCredential",
      name: `${l.title} (${l.subtitle})`,
      identifier: l.number,
    })),
  };
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to prevent breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <PharmacyJsonLd />
      <Hero />
      <InfoStrip />
      <TrustStrip />
      <AboutSection />
      <OfferSection />
      <ShopByCategory />
      <HowItWorks />
      <ServicesSection />
      <PharmacistHighlight />
      <Testimonials />
      <VisitSection />
      <HomeFaq />
      <RegulatoryInfo />
    </>
  );
}
