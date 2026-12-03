"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Luxury Living Room",
    category: "Living Room",
    location: "Bhavnagar • 3 BHK",
    description:
      "Fluted teak wall paneling, custom L-shaped lounger sofa, and warm recessed cove lighting.",
    image: "/images/living room.png",
  },
  {
    title: "Modern Kitchen",
    category: "Kitchen",
    location: "Ahmedabad • 4 BHK",
    description:
      "Matte acrylic handleless shutters, quartz countertop, tall pantry unit, and German soft-close channels.",
    image: "/images/kitchen.png",
  },
  {
    title: "Premium Bedroom",
    category: "Bedroom",
    location: "Surat • Master Suite",
    description:
      "Upholstered headboard wall, floating bedside consoles, and layered ambient profile lighting.",
    image: "/images/bedroom.png",
  },
  {
    title: "Designer Wardrobe",
    category: "Wardrobe",
    location: "Vadodara • Walk-In",
    description:
      "Floor-to-ceiling tinted glass and walnut laminate shutters with sensor-activated interior LEDs.",
    image: "/images/wardrom.png",
  },
  {
    title: "Dining Area",
    category: "Dining",
    location: "Rajkot • Villa",
    description:
      "6-seater Italian marble dining ensemble paired with an illuminated glass-front crockery bar.",
    image: "/images/dininghall.png",
  },
  {
    title: "TV Unit Design",
    category: "TV Unit",
    location: "Gandhinagar • 3 BHK",
    description:
      "Book-matched marble backdrop, concealed wiring console, and floating wooden display shelves.",
    image: "/images/tvunit.png",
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

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] =
    useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) =>
            project.category === activeCategory
        );

  return (
    <section
      id="portfolio"
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-[#C89B63] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Our Portfolio
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            Luxury Interior
            <span className="block text-[#C89B63]">
              Showcase
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg leading-relaxed">
            Explore our collection of beautifully crafted
            luxury interiors and premium living spaces.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-12">

          {categories.map((item) => (
            <button
              key={item}
              onClick={() =>
                setActiveCategory(item)
              }
              className={`px-6 py-3 rounded-full border transition-all duration-300 shadow-sm ${
                activeCategory === item
                  ? "bg-[#C89B63] text-white border-[#C89B63]"
                  : "bg-white border-[#E7DCC8] text-[#1A1A1A] hover:bg-[#C89B63] hover:text-white"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 md:mt-20">

          {filteredProjects.map(
            (project, index) => (
              <motion.div
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group overflow-hidden rounded-[32px] bg-white border border-[#E7DCC8] shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_80px_rgba(201,155,99,0.15)] transition-all duration-500"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-[280px] md:h-[350px]">

                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                </div>

                {/* Content */}
                <div className="p-6">

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#C89B63] text-xs tracking-[3px] uppercase font-medium">
                      {project.category}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">
                      {project.location}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-[#1A1A1A]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <Link
                    href="/portfolio"
                    className="inline-block mt-5 text-[#C89B63] font-semibold hover:translate-x-1 transition-all"
                  >
                    View Project →
                  </Link>

                </div>

              </motion.div>
            )
          )}

        </div>

        {/* CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <button className="px-10 py-4 bg-[#C89B63] text-white rounded-full font-semibold shadow-[0_10px_30px_rgba(201,155,99,0.25)] hover:scale-105 transition-all duration-300">
            View All Projects
          </button>
        </motion.div>

      </div>
    </section>
  );
}