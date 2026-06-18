"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Luxury Living Room",
    description:
      "Elegant living spaces crafted with premium materials and timeless aesthetics.",
  },
  {
    title: "Modular Kitchen",
    description:
      "Modern kitchens combining functionality, beauty and smart storage.",
  },
  {
    title: "Bedroom Interiors",
    description:
      "Comfortable and luxurious bedroom concepts tailored to your lifestyle.",
  },
  {
    title: "Wardrobe Design",
    description:
      "Custom wardrobe solutions with premium finishes and organization systems.",
  },
  {
    title: "POP Ceiling",
    description:
      "Creative false ceiling designs that elevate your interior ambiance.",
  },
  {
    title: "Turnkey Projects",
    description:
      "Complete interior execution from design planning to final handover.",
  },
];

export default function ServicesShowcase() {
  return (
    <section className="py-28 bg-[#0f0a07]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center">
          <p className="text-[#F4C77A] uppercase tracking-[6px]">
            What We Offer
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white mt-4">
            Premium
            <span className="block text-[#F4C77A]">
              Interior Services
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.1,
              }}
              className="p-8 rounded-[30px] bg-[#120904] border border-[#F4C77A]/10 hover:border-[#F4C77A]/30 transition"
            >
              <h3 className="text-[#F4C77A] text-2xl font-bold">
                {service.title}
              </h3>

              <p className="text-neutral-400 mt-4">
                {service.description}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}