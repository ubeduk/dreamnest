"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Luxury Living Room",
    category: "Living Room",
    image: "/images/portfolio/living-room.jpg",
  },
  {
    title: "Modern Kitchen",
    category: "Kitchen",
    image: "/images/portfolio/kitchen.jpg",
  },
  {
    title: "Premium Bedroom",
    category: "Bedroom",
    image: "/images/portfolio/bedroom.jpg",
  },
  {
    title: "Designer Wardrobe",
    category: "Wardrobe",
    image: "/images/portfolio/wardrobe.jpg",
  },
  {
    title: "Dining Area",
    category: "Dining",
    image: "/images/portfolio/dining.jpg",
  },
  {
    title: "TV Unit Design",
    category: "TV Unit",
    image: "/images/portfolio/tv-unit.jpg",
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative py-20 md:py-28 lg:py-32 bg-[#0f0a07] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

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
          <p className="text-[#F4C77A] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Our Portfolio
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            Luxury Interior
            <span className="block text-[#F4C77A]">
              Showcase
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
            Explore our collection of beautifully crafted
            luxury interiors and premium living spaces.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mt-10 md:mt-14">

          {[
            "All",
            "Living Room",
            "Kitchen",
            "Bedroom",
            "Wardrobe",
            "Dining",
            "TV Unit",
          ].map((item) => (
            <button
              key={item}
              className="px-5 py-3 rounded-full border border-[#C89B63]/20 text-[#FFF5E1] hover:bg-[#F4C77A] hover:text-black transition-all"
            >
              {item}
            </button>
          ))}

        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14 md:mt-20">

          {projects.map((project, index) => (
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
              className="group overflow-hidden rounded-[30px] border border-[#C89B63]/10 bg-[#1A0D08]"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-[280px] md:h-[350px]">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              </div>

              {/* Content */}
              <div className="p-6">

                <span className="text-[#F4C77A] text-xs tracking-[3px] uppercase">
                  {project.category}
                </span>

                <h3 className="mt-3 text-2xl font-bold text-[#FFF5E1]">
                  {project.title}
                </h3>

                <p className="mt-3 text-[#B7A18F] text-sm">
                  Premium luxury design crafted with
                  elegance and attention to detail.
                </p>

                <button className="mt-5 text-[#F4C77A] font-medium">
                  View Project →
                </button>

              </div>

            </motion.div>
          ))}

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
          className="text-center mt-16 md:mt-20"
        >

          <button className="px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition-all">
            View All Projects
          </button>

        </motion.div>

      </div>
    </section>
  );
}