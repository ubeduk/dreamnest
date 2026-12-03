import type { Metadata } from "next";
import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import AboutSection from "@/sections/AboutSection";
import JsonLd from "@/components/JsonLd";
import { buildBreadcrumbSchema, buildPageMetadata, getBaseUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About DreamNest Wood | Luxury Interior Studio Since 2015",
  description:
    "Founded in 2015 in Gujarat, DreamNest Wood has delivered 500+ luxury residential and commercial interiors using BWP marine-grade plywood, German hardware, and a 10-year warranty.",
  path: "/about",
  keywords: [
    "about DreamNest Wood",
    "interior design studio Gujarat",
    "BWP marine ply furniture",
  ],
  ogImage: "/images/about_interior.png",
});

export default function AboutPage() {
  const baseUrl = getBaseUrl();
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About DreamNest Wood",
    url: `${baseUrl}/about`,
    description:
      "Story, craftsmanship standards, and 10+ years of turnkey luxury interior experience across Gujarat.",
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={[aboutSchema, breadcrumbSchema]} />
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">

        {/* Hero Banner */}
        <section className="relative pt-40 pb-24 overflow-hidden">

          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9] via-[#F8F6F2] to-[#F8F6F2]" />

          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

            <span className="text-[#C89B63] uppercase tracking-[6px] font-medium">
              About DreamNest
            </span>

            <h1 className="font-editorial text-5xl md:text-7xl lg:text-8xl font-semibold text-[#1A1A1A] mt-6 leading-[0.95]">
              Crafting
              <span className="block italic font-normal text-[#C89B63]">
                Luxury Spaces
              </span>
            </h1>

            <p className="max-w-3xl text-gray-600 text-lg mt-8 leading-relaxed">
              Transforming ordinary homes into extraordinary
              living experiences through premium design,
              craftsmanship and innovation.
            </p>

          </div>

        </section>

        {/* About Section */}
        <AboutSection />

        {/* Story Section */}
        <section className="py-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid lg:grid-cols-2 gap-16">

              <div>

                <span className="text-[#C89B63] uppercase tracking-[6px] font-medium">
                  Our Story
                </span>

                <h2 className="text-5xl font-bold text-[#1A1A1A] mt-5">
                  Building Dream Homes Since 2015
                </h2>

              </div>

              <div>

                <p className="text-gray-600 leading-relaxed text-lg">
                  DreamNest Wood began with a vision of creating
                  luxurious interiors that combine beauty,
                  functionality and comfort.
                </p>

                <p className="text-gray-600 leading-relaxed mt-6 text-lg">
                  Today we have successfully completed hundreds
                  of residential and commercial projects while
                  maintaining exceptional quality standards.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* Stats */}
        <section className="pb-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

              <Stat value="500+" label="Projects" />
              <Stat value="450+" label="Happy Clients" />
              <Stat value="10+" label="Years Experience" />
              <Stat value="2000+" label="Design Concepts" />

            </div>

          </div>

        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-[#FFFDF9]">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="text-center">

              <span className="text-[#C89B63] uppercase tracking-[6px]">
                Why Choose Us
              </span>

              <h2 className="text-5xl md:text-6xl font-bold text-[#1A1A1A] mt-5">
                Why Choose DreamNest
              </h2>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

              {[
                "Premium Materials",
                "Expert Designers",
                "Turnkey Solutions",
                "Transparent Pricing",
              ].map((item) => (
                <div
                  key={item}
                  className="bg-white border border-[#E7DCC8] rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <h3 className="text-[#1A1A1A] text-xl font-semibold">
                    {item}
                  </h3>

                  <p className="text-gray-600 mt-4">
                    Delivering excellence and luxury in every
                    interior project we undertake.
                  </p>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Team */}
        {/* <section className="py-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="text-center">

              <span className="text-[#C89B63] uppercase tracking-[6px]">
                Our Experts
              </span>

              <h2 className="text-5xl md:text-6xl font-bold text-[#1A1A1A] mt-5">
                Meet Our Team
              </h2>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl overflow-hidden bg-white border border-[#E7DCC8] shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-[350px] bg-[#F3EFE8]" />

                  <div className="p-6">

                    <h3 className="text-[#1A1A1A] text-xl font-semibold">
                      Designer {item}
                    </h3>

                    <p className="text-[#C89B63] mt-2 font-medium">
                      Interior Specialist
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </section> */}

      </main>

      <Footer />
    </>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="bg-white border border-[#E7DCC8] rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition-all duration-300">

      <h3 className="text-5xl font-bold text-[#C89B63]">
        {value}
      </h3>

      <p className="text-gray-600 mt-3">
        {label}
      </p>

    </div>
  );
}