import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import HomeExperienceBento from "../components/HomeExperienceBento";
import BeforeAfterSection from "../sections/BeforeAfterSection";
import HomeFaqSection from "../components/HomeFaqSection";
import Footer from "../components/Footer";
import JsonLd from "@/components/JsonLd";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  HOME_FAQS,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "DreamNest Wood | Luxury Interior Design & Turnkey Home Solutions in Gujarat",
  description:
    "DreamNest Wood designs and delivers turnkey luxury home interiors, modular kitchens, bespoke wardrobes, and 3D visualizations across Bhavnagar, Ahmedabad, Surat, Vadodara, and Gujarat.",
  path: "/",
  keywords: [
    "best interior designer in Bhavnagar",
    "luxury home interior Gujarat",
    "45 day turnkey interior",
  ],
  ogImage: "/images/after1.png",
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  const breadcrumbSchema = buildBreadcrumbSchema([{ name: "Home", path: "/" }]);

  return (
    <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Curated Studio Bento (Links to About, Services, Process, Portfolio, Testimonials) */}
      <HomeExperienceBento />

      {/* Exclusive Before & After Transformations */}
      <BeforeAfterSection />

      {/* Visible FAQ matching FAQPage JSON-LD for Google & AI Overviews */}
      <HomeFaqSection />

      {/* Footer with Single Consultation CTA */}
      <Footer showCta={true} />
    </main>
  );
}
