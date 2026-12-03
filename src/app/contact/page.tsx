import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/sections/ContactSection";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getBaseUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Book Free Consultation | DreamNest Wood",
  description:
    "Book a free interior design consultation and complimentary 2D layout & BOQ estimate with DreamNest Wood. Call +91 9537272095 or +91 9979909315 across Gujarat.",
  path: "/contact",
  keywords: [
    "book interior consultation Gujarat",
    "DreamNest Wood phone number",
    "interior designer Bhavnagar contact",
  ],
});

export default function ContactPage() {
  const baseUrl = getBaseUrl();
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact DreamNest Wood",
    url: `${baseUrl}/contact`,
    description:
      "Schedule a free consultation, share your floor plan, or chat on WhatsApp with DreamNest Wood.",
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
      <JsonLd data={[contactSchema, breadcrumbSchema]} />
      <Navbar />

      {/* Page Spacer */}
      <div className="h-28" />

      <ContactSection />

      <Footer showCta={false} />
    </main>
  );
}
