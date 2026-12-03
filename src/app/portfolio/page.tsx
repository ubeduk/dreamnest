"use client";

import { useState } from "react";
import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X, Maximize2 } from "lucide-react";

type Project = {
  id: number;
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
};

const projects: Project[] = [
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
    image: "/images/before2.png",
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
        {/* Hero */}
        <section className="pt-40 pb-14 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#E7DCC8]">
              <div>
                <p className="text-[#C89B63] uppercase tracking-[8px] text-xs md:text-sm font-medium">
                  Our Portfolio
                </p>

                <h1 className="font-editorial text-[#1A1A1A] font-semibold leading-[0.95] mt-5 text-6xl md:text-8xl">
                  Luxury{" "}
                  <span className="italic font-normal text-[#C89B63]">
                    Projects
                  </span>
                </h1>
              </div>

              <p className="max-w-md text-gray-600 text-base md:text-lg leading-relaxed">
                Explore our curated portfolio of completed residences across
                Gujarat—from bespoke living rooms and modular kitchens to
                turnkey villas crafted by DreamNest Wood.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="pb-12">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-wrap gap-3">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setActiveCategory(item)}
                  className={`px-6 py-2.5 rounded-full border text-sm transition-all duration-300 font-medium ${
                    activeCategory === item
                      ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md"
                      : "bg-white border-[#E7DCC8] text-[#1A1A1A] hover:border-[#C89B63]"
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
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer overflow-hidden rounded-[28px] bg-white border border-[#E7DCC8] shadow-[0_10px_35px_rgba(0,0,0,0.04)] hover:border-[#C89B63] hover:shadow-[0_25px_70px_rgba(201,155,99,0.16)] transition-all duration-500 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-[270px] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                      <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#1A1A1A] opacity-0 group-hover:opacity-100 transition-opacity shadow">
                        <Maximize2 size={15} />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#C89B63] text-[11px] uppercase tracking-[2.5px] font-semibold">
                          {project.category}
                        </span>
                        <span className="text-xs text-gray-500">
                          {project.location}
                        </span>
                      </div>

                      <h3 className="font-editorial text-[#1A1A1A] text-2xl font-semibold mt-3">
                        {project.title}
                      </h3>

                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <span className="inline-flex items-center gap-1.5 text-[#1A1A1A] group-hover:text-[#C89B63] font-semibold text-sm transition-colors">
                      Inspect Project
                      <ArrowUpRight size={15} className="text-[#C89B63]" />
                    </span>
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

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#F8F6F2] border border-[#E7DCC8] rounded-[32px] overflow-hidden shadow-2xl grid md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white border border-[#E7DCC8] flex items-center justify-center text-[#1A1A1A] hover:bg-[#C89B63] hover:text-white transition"
            >
              <X size={18} />
            </button>

            <div className="md:col-span-7 relative h-[280px] md:h-[440px]">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="md:col-span-5 p-7 md:p-9 flex flex-col justify-between bg-white">
              <div>
                <span className="text-xs uppercase tracking-[3px] text-[#C89B63] font-semibold">
                  {selectedProject.category} · {selectedProject.location}
                </span>
                <h2 className="font-editorial text-3xl md:text-4xl font-semibold text-[#1A1A1A] mt-3 leading-tight">
                  {selectedProject.title}
                </h2>
                <div className="w-10 h-[2px] bg-[#C89B63] my-5" />
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#1A1A1A] text-white font-semibold text-sm hover:bg-[#C89B63] transition-colors"
              >
                Request Similar Design
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <h3 className="font-editorial text-[#C89B63] text-5xl font-semibold">
        {value}
      </h3>
      <p className="text-gray-600 text-xs uppercase tracking-[2.5px] mt-2 font-medium">
        {label}
      </p>
    </div>
  );
}
