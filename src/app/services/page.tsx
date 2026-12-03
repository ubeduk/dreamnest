import type { Metadata } from "next";
import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import ServicesShowcase from "../../components/ServicesShowcase";
import ProcessTimeline from "../../components/ProcessTimeline";
import WhyChooseUs from "../../components/WhyChooseUs";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getBaseUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Turnkey Interior Services | Modular Kitchens, Wardrobes & 3D Design",
  description:
    "Explore DreamNest Wood services in Gujarat: 2D space planning, 3D visualization, modular kitchens, bespoke wardrobes, POP false ceilings, lighting, and turnkey home renovation.",
  path: "/services",
  keywords: [
    "modular kitchen design Gujarat",
    "3D interior design Bhavnagar",
    "custom wardrobe maker Ahmedabad",
    "POP false ceiling lighting",
  ],
  ogImage: "/images/kitchen.png",
});

export default function ServicesPage() {
  const baseUrl = getBaseUrl();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Turnkey Interior Design & Custom Woodwork",
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [
      "Bhavnagar",
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Gandhinagar",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "DreamNest Wood Interior Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "2D Space Planning & 3D Visualization" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Factory-Finished Modular Kitchens" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bespoke Wardrobes & Complete Furniture" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "POP False Ceiling & Architectural Lighting" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Turnkey Home & Villa Renovation" } },
      ],
    },
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema]} />
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
        {/* Hero */}
        <section className="relative pt-40 pb-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E7DCC8]">
              <div>
                <p className="text-[#C89B63] uppercase tracking-[8px] text-xs md:text-sm font-medium">
                  Turnkey Solutions
                </p>

                <h1 className="font-editorial font-semibold leading-[0.95] mt-5 text-6xl md:text-8xl text-[#1A1A1A]">
                  Interior{" "}
                  <span className="italic font-normal text-[#C89B63]">
                    Services
                  </span>
                </h1>
              </div>

              <p className="max-w-md text-gray-600 text-base md:text-lg leading-relaxed">
                From Vastu-aligned 2D layouts and photorealistic 3D renders to
                factory-finished modular kitchens, custom woodwork, POP
                ceilings, and complete turnkey execution.
              </p>
            </div>
          </div>
        </section>

        <ServicesShowcase />

        <ProcessTimeline />

        <WhyChooseUs />
      </main>

      <Footer />
    </>
  );
}
