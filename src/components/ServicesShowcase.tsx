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
    <section className="relative py-24 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center">

          <p className="text-[#C89B63] uppercase tracking-[6px] font-medium">
            What We Offer
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-[#1A1A1A] mt-4">
            Premium
            <span className="block text-[#C89B63]">
              Interior Services
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg leading-relaxed">
            Discover our complete range of luxury interior
            solutions designed to transform your home into
            a timeless masterpiece.
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              whileHover={{
                y: -10,
              }}
              className="group bg-white border border-[#E7DCC8] rounded-[30px] p-8 shadow-sm hover:shadow-[0_20px_60px_rgba(201,155,99,0.15)] transition-all duration-500"
            >
              {/* Number */}
              <div className="w-14 h-14 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                <span className="text-[#C89B63] text-lg font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>

              {/* Title */}
              <h3 className="text-[#1A1A1A] text-2xl font-bold mt-6">
                {service.title}
              </h3>

              {/* Divider */}
              <div className="w-12 h-[2px] bg-[#C89B63] mt-4 group-hover:w-20 transition-all duration-500" />

              {/* Description */}
              <p className="text-gray-600 mt-5 leading-relaxed">
                {service.description}
              </p>

            </motion.div>
          ))}

        </div>

        {/* Bottom CTA */}
        {/* <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="mt-20"
        >
          <div className="rounded-[35px] bg-gradient-to-r from-[#C89B63] to-[#D9B07A] p-10 md:p-14 text-center shadow-[0_20px_80px_rgba(201,155,99,0.25)]">

            <h3 className="text-3xl md:text-5xl font-bold text-white">
              Ready To Transform
              <span className="block">
                Your Dream Home?
              </span>
            </h3>

            <p className="max-w-2xl mx-auto mt-5 text-white/90 text-lg">
              Let our experts create a luxurious living space
              tailored to your lifestyle and vision.
            </p>

            <button className="mt-8 px-8 py-4 bg-white text-[#C89B63] rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
              Get Free Consultation
            </button>

          </div>
        </motion.div> */}

      </div>

    </section>
  );
}