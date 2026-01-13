
import Hero from "./components/Hero";
import FeaturedCarousel from "./components/FeaturedCarousel";
import CTASection from "./components/CTASection";
import ObjectivesSection from "./components/ObjectivesSection";
import ContactSection from "./components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCarousel />
      <ObjectivesSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
