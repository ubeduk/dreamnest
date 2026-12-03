"use client";

import { useState } from "react";
import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Fluted Oak Living Room",
    category: "Living Room",
    location: "Bhavnagar • 3 BHK",
    description:
      "Warm teak wall paneling, custom L-shaped lounger, and layered recessed cove lighting.",
    image: "/images/living room.png",
  },
  {
    id: 2,
    title: "Matte Acrylic Modular Kitchen",
    category: "Kitchen",
    location: "Ahmedabad • 4 BHK",
    description:
      "Handleless BWP marine-ply cabinetry, quartz island counter, and German soft-close channels.",
    image: "/images/kitchen.png",
  },
  {
    id: 3,
    title: "Serene Master Bedroom",
    category: "Bedroom",
    location: "Surat • Master Suite",
    description:
      "Upholstered accent headboard, floating side tables, and warm indirect ambient lighting.",
    image: "/images/bedroom.png",
  },
  {
    id: 4,
    title: "Tinted Glass Walk-In Wardrobe",
    category: "Wardrobe",
    location: "Vadodara • 4 BHK",
    description:
      "Floor-to-ceiling fluted glass shutters with motion-sensor LEDs and velvet jewelry drawers.",
    image: "/images/wardrom.png",
  },
  {
    id: 5,
    title: "Italian Marble Dining Hall",
    category: "Dining",
    location: "Rajkot • Villa",
    description:
      "6-seater stone-top dining ensemble paired with an illuminated crockery and bar console.",
    image: "/images/dininghall.png",
  },
  {
    id: 6,
    title: "Book-Matched Marble TV Unit",
    category: "TV Unit",
    location: "Gandhinagar • 3 BHK",
    description:
      "Concealed wiring media wall with floating walnut drawers and architectural spotlighting.",
    image: "/images/tvunit.png",
  },
  {
    id: 7,
    title: "Contemporary Residence Lounge",
    category: "Living Room",
    location: "Bhavnagar • Duplex",
    description:
      "Open-concept living and foyer design featuring custom veneers and statement chandelier.",
    image: "/images/after1.png",
  },
  {
    id: 8,
    title: "Turnkey Villa Kitchen",
    category: "Kitchen",
    location: "Ahmedabad • Villa",
    description:
      "High-utility parallel modular kitchen with built-in oven tower, chimney, and pantry pull-outs.",
    image: "/images/after2.png",
  },
];

const categories = [
  "All",
  "Living Room",
  "Kitchen",
  "Bedroom",
  "Wardrobe",
  "Dining",
  "TV Unit",
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
        {/* Hero */}
        <section className="pt-40 pb-16 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
            <p className="text-[#C89B63] uppercase tracking-[8px] text-sm font-medium">
              Our Portfolio
            </p>

            <h1 className="text-[#1A1A1A] font-black leading-[0.9] mt-6">
              <span className="block text-6xl md:text-8xl lg:text-9xl">
                Luxury
              </span>

              <span className="block text-[#C89B63] text-6xl md:text-8xl lg:text-9xl">
                Projects
              </span>
            </h1>

            <p className="max-w-3xl mt-8 text-gray-600 text-lg leading-relaxed">
              Explore our curated portfolio of completed residences across
              Gujarat—from bespoke living rooms and modular kitchens to turnkey
              villas crafted by DreamNest Wood.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="pb-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`px-6 py-3 rounded-full border transition-all duration-300 shadow-sm font-medium ${
                    activeCategory === item
                      ? "bg-[#C89B63] text-white border-[#C89B63]"
                      : "bg-white border-[#E7DCC8] text-[#1A1A1A] hover:bg-[#C89B63] hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Portfolio Grid */}
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group overflow-hidden rounded-[30px] bg-white border border-[#E7DCC8] shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_80px_rgba(201,155,99,0.15)] transition-all duration-500"
                >
                  <div className="relative h-[280px] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#C89B63] text-xs uppercase tracking-[2px] font-semibold">
                        {project.category}
                      </span>
                      <span className="text-xs text-gray-500">
                        {project.location}
                      </span>
                    </div>

                    <h3 className="text-[#1A1A1A] text-xl font-bold mt-3">
                      {project.title}
                    </h3>

                    <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                      {project.description}
                    </p>

                    <Link
                      href="/contact"
                      className="inline-block mt-5 text-[#C89B63] font-semibold text-sm hover:translate-x-1 transition-all"
                    >
                      Request Similar Design →
                    </Link>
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
              <Stat value="500+" label="Projects Delivered" />
              <Stat value="450+" label="Happy Families" />
              <Stat value="10+" label="Years Experience" />
              <Stat value="10 Yr" label="Structural Warranty" />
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
