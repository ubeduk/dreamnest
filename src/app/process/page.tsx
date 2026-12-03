import type { Metadata } from "next";
import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import ProcessSection from "@/sections/ProcessSection";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our 6-Step Design Process | 45-Day Turnkey Interior Execution",
  description:
    "Discover DreamNest Wood's 6-step interior workflow: consultation, 2D & 3D design, transparent BOQ planning, factory CNC craft, site installation, and 45-day handover.",
  path: "/process",
  keywords: [
    "interior design process",
    "45 day interior delivery",
    "BOQ interior planning Gujarat",
  ],
});

export default function ProcessPage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How DreamNest Wood Delivers Turnkey Luxury Interiors",
    description:
      "A 6-step streamlined interior design and execution workflow from consultation to 45-day handover.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Consultation", text: "Site visit, laser measurements, lifestyle discovery, and budget alignment." },
      { "@type": "HowToStep", position: 2, name: "2D & 3D Design", text: "Vastu-compliant 2D floor plans and photorealistic 3D renders." },
      { "@type": "HowToStep", position: 3, name: "Material Planning", text: "Transparent itemized BOQ, plywood/veneer selection, and fixed schedule." },
      { "@type": "HowToStep", position: 4, name: "Factory Craft", text: "Precision CNC cutting, edge-banding, and modular fabrication." },
      { "@type": "HowToStep", position: 5, name: "Site Installation", text: "Dedicated site engineer overseeing civil, electrical, POP, lighting, and furniture fitting." },
      { "@type": "HowToStep", position: 6, name: "Final Handover", text: "Multi-point quality audit, deep cleaning, and 10-year structural warranty." },
    ],
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Process", path: "/process" },
  ]);

  return (
    <>
      <JsonLd data={[howToSchema, breadcrumbSchema]} />
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">

        {/* Hero Section */}
        <section className="relative pt-40 pb-24 overflow-hidden">

          <div className="absolute inset-0">

            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

            <p className="text-[#C89B63] uppercase tracking-[8px] text-sm font-medium">
              Our Workflow
            </p>

            <h1 className="font-editorial font-semibold leading-[0.95] mt-6">

              <span className="block text-[#1A1A1A] text-6xl md:text-8xl lg:text-9xl">
                Design
              </span>

              <span className="block italic font-normal text-[#C89B63] text-6xl md:text-8xl lg:text-9xl">
                Process
              </span>

            </h1>

            <p className="max-w-3xl mt-8 text-gray-600 text-lg md:text-xl leading-relaxed">
              From consultation to final handover, our streamlined
              process ensures every DreamNest project is delivered
              with premium quality, transparency and exceptional
              craftsmanship.
            </p>

          </div>

        </section>

        {/* Process Timeline */}
        <ProcessSection />

        {/* Why Process Works */}
        <section className="py-24">

          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <div>

                <p className="text-[#C89B63] uppercase tracking-[6px] font-medium">
                  Why Our Process Works
                </p>

                <h2 className="text-4xl md:text-6xl font-bold text-[#1A1A1A] mt-5">
                  Luxury Design
                  <span className="block text-[#C89B63]">
                    Simplified
                  </span>
                </h2>

                <p className="text-gray-600 mt-6 leading-relaxed">
                  Every stage is carefully planned and executed by
                  our experienced designers and project managers.
                  We focus on clear communication, quality control
                  and timely delivery.
                </p>

                <p className="text-gray-600 mt-5 leading-relaxed">
                  Our approach ensures a stress-free experience while
                  delivering interiors that exceed expectations.
                </p>

              </div>

              <div className="grid grid-cols-2 gap-5">

                <div className="bg-white border border-[#E7DCC8] rounded-[30px] p-6 shadow-sm">
                  <h3 className="text-[#C89B63] text-4xl font-bold">
                    500+
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Projects Delivered
                  </p>
                </div>

                <div className="bg-white border border-[#E7DCC8] rounded-[30px] p-6 shadow-sm">
                  <h3 className="text-[#C89B63] text-4xl font-bold">
                    450+
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Happy Clients
                  </p>
                </div>

                <div className="bg-white border border-[#E7DCC8] rounded-[30px] p-6 shadow-sm">
                  <h3 className="text-[#C89B63] text-4xl font-bold">
                    10+
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Years Experience
                  </p>
                </div>

                <div className="bg-white border border-[#E7DCC8] rounded-[30px] p-6 shadow-sm">
                  <h3 className="text-[#C89B63] text-4xl font-bold">
                    100%
                  </h3>
                  <p className="text-gray-600 mt-2">
                    Quality Commitment
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* CTA
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-5">

            <div className="rounded-[40px] bg-gradient-to-r from-[#C89B63] to-[#D9B07A] p-10 md:p-16 text-center shadow-[0_20px_80px_rgba(201,155,99,0.25)]">

              <p className="uppercase tracking-[6px] text-white/90">
                Start Your Journey
              </p>

              <h2 className="text-4xl md:text-6xl font-bold text-white mt-6">
                Ready To Build
                <span className="block">
                  Your Dream Home?
                </span>
              </h2>

              <p className="text-white/90 mt-6 max-w-2xl mx-auto">
                Let's discuss your vision and create a luxury
                interior space tailored to your lifestyle.
              </p>

              <button className="mt-10 px-10 py-4 bg-white text-[#C89B63] rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
                Free Consultation
              </button>

            </div>

          </div>

        </section> */}

      </main>

      <Footer />
    </>
  );
}