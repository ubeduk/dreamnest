import type { Metadata } from "next";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import HomeExperienceBento from "../components/HomeExperienceBento";
import BeforeAfterSection from "../sections/BeforeAfterSection";
import Footer from "../components/Footer";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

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
  mainEntity: [
    {
      "@type": "Question",
      name: "Which cities in Gujarat does DreamNest Wood serve?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "DreamNest Wood is based in Bhavnagar, Gujarat and delivers turnkey residential and commercial interior projects across Bhavnagar, Ahmedabad, Surat, Vadodara, Rajkot, and Gandhinagar.",
      },
    },
    {
      "@type": "Question",
      name: "How long does DreamNest Wood take to complete a home interior project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Turnkey apartment and villa interiors are typically completed in 45 days from design sign-off, backed by factory CNC fabrication and dedicated on-site supervision.",
      },
    },
    {
      "@type": "Question",
      name: "What materials and warranty does DreamNest Wood provide?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We build with BWP marine-grade plywood, HDHMR boards, and German soft-close hardware, backed by a 10-year structural warranty and transparent itemized BOQ pricing.",
      },
    },
  ],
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

      {/* Footer with Single Consultation CTA */}
      <Footer showCta={true} />
    </main>
  );
}
