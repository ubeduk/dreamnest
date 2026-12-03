import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { Quote } from "lucide-react";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Testimonials & Reviews | 4.9/5 Rated Interior Studio",
  description:
    "Read verified client stories from 450+ homeowners across Ahmedabad, Surat, Vadodara, Rajkot, Bhavnagar, and Gandhinagar who transformed their homes with DreamNest Wood.",
  path: "/testimonials",
  keywords: [
    "DreamNest Wood reviews",
    "interior designer client testimonials Gujarat",
    "best rated interior studio Bhavnagar",
  ],
});

const testimonials = [
  {
    id: 1,
    name: "Rajesh Patel",
    location: "3 BHK Turnkey Interior • Ahmedabad",
    rating: 5,
    review:
      "DreamNest Wood transformed our bare apartment into a warm, luxury home in 45 days. Their 3D renders matched the final handover down to the lighting.",
  },
  {
    id: 2,
    name: "Priya Shah",
    location: "4 BHK Villa Interior • Surat",
    rating: 5,
    review:
      "Amazing experience from consultation to handover. Every detail—from the fluted wood paneling to the master wardrobe—was executed with precision.",
  },
  {
    id: 3,
    name: "Amit Mehta",
    location: "Modular Kitchen & Dining • Vadodara",
    rating: 5,
    review:
      "Transparent BOQ pricing with zero hidden costs. The BWP marine-ply kitchen and German soft-close hardware feel solid and effortless every day.",
  },
  {
    id: 4,
    name: "Neha Desai",
    location: "3 BHK Residence • Rajkot",
    rating: 5,
    review:
      "The modular kitchen and walk-in wardrobe designs exceeded our expectations. Our dedicated site manager kept us updated every week.",
  },
  {
    id: 5,
    name: "Vikram Joshi",
    location: "Bungalow Renovation • Bhavnagar",
    rating: 5,
    review:
      "Outstanding craftsmanship and luxury finishing throughout our villa. Having civil, electrical, POP, and furniture under one roof saved us months.",
  },
  {
    id: 6,
    name: "Rina Patel",
    location: "Luxury Penthouse • Gandhinagar",
    rating: 5,
    review:
      "Excellent project management and timeless interior concepts. Guests always compliment our living room TV unit and cove lighting.",
  },
];

export default function TestimonialsPage() {
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: testimonials.map((t, index) => ({
      "@type": "Review",
      position: index + 1,
      author: { "@type": "Person", name: t.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: t.rating,
        bestRating: 5,
      },
      reviewBody: t.review,
    })),
  };
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Testimonials", path: "/testimonials" },
  ]);

  return (
    <>
      <JsonLd data={[reviewSchema, breadcrumbSchema]} />
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
        {/* Hero */}
        <section className="relative pt-40 pb-16 overflow-hidden">
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E7DCC8]">
              <div>
                <p className="text-[#C89B63] uppercase tracking-[8px] text-xs md:text-sm font-medium">
                  Client Stories
                </p>

                <h1 className="font-editorial text-[#1A1A1A] font-semibold leading-[0.95] mt-5 text-6xl md:text-8xl">
                  Happy{" "}
                  <span className="italic font-normal text-[#C89B63]">
                    Clients
                  </span>
                </h1>
              </div>

              <p className="max-w-md text-gray-600 text-base md:text-lg leading-relaxed">
                Hear from homeowners across Gujarat who trusted DreamNest Wood
                to design, craft, and deliver their dream living spaces.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#E7DCC8] rounded-[30px] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(201,155,99,0.15)] transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center mb-5">
                    <Quote size={22} className="text-[#C89B63]" />
                  </div>

                  <div className="flex mb-4 gap-1">
                    {[...Array(item.rating)].map((_, index) => (
                      <span key={index} className="text-[#C89B63] text-xl">
                        ★
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-600 leading-relaxed">
                    &ldquo;{item.review}&rdquo;
                  </p>

                  <div className="mt-8 border-t border-[#E7DCC8] pt-5">
                    <h3 className="text-[#1A1A1A] text-xl font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-[#C89B63] text-sm mt-1 font-medium">
                      {item.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-white border-y border-[#E7DCC8]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              <Stat value="500+" label="Projects Completed" />
              <Stat value="450+" label="Happy Families" />
              <Stat value="4.9 / 5" label="Client Rating" />
              <Stat value="10+" label="Years Experience" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <h3 className="text-[#C89B63] text-4xl md:text-5xl font-bold">
        {value}
      </h3>
      <p className="text-gray-600 mt-2 font-medium">{label}</p>
    </div>
  );
}
