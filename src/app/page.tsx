import Navbar from "../components/navbar";

import Hero from "../components/hero";
import AboutSection from "../sections/AboutSection";
import ServicesSection from "../sections/ServicesSection";
import ProcessSection from "../sections/ProcessSection";
import SpecialOfferSection from "../sections/SpecialOfferSection";
import PricingSection from "../sections/PricingSection";
import PortfolioSection from "../sections/PortfolioSection";
import BeforeAfterSection from "../sections/BeforeAfterSection";
import WhyChooseUsSection from "../sections/WhyChooseUsSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import ContactSection from "../sections/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0f0a07] min-h-screen overflow-hidden">

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* About DreamNest */}
      <AboutSection />

      {/* Services */}
      <ServicesSection />

      {/* Process Timeline */}
      <ProcessSection />

      {/* Special Offer */}
      {/* <SpecialOfferSection /> */}

      {/* Pricing */}
      {/* <PricingSection /> */}

      {/* Portfolio */}
      <PortfolioSection />

      {/* Before & After */}
      <BeforeAfterSection />

      {/* Why Choose Us */}
      <WhyChooseUsSection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer />

    </main>
  );
}