"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 lg:py-32 bg-[#120904] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/5 blur-[150px]" />

        <div className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/5 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* IMAGE SECTION */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            {/* Gold Border */}
            <div className="absolute -inset-3 md:-inset-5 border border-[#C89B63]/20 rounded-[25px] md:rounded-[35px]" />

            {/* Image */}
            <div className="relative overflow-hidden rounded-[20px] md:rounded-[30px]">

              <Image
                src="/images/about_interior.png"
                alt="DreamNest Wood Interior"
                width={800}
                height={1000}
                className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            </div>

            {/* Floating Experience Card */}
            <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 bg-[#1A0D08]/90 backdrop-blur-xl border border-[#C89B63]/20 rounded-2xl p-4 md:p-6">

              <h3 className="text-3xl md:text-5xl font-bold text-[#F4C77A]">
                10+
              </h3>

              <p className="text-xs md:text-sm text-[#FFF5E1] uppercase tracking-[2px] md:tracking-[4px]">
                Years Experience
              </p>

            </div>
          </motion.div>

          {/* CONTENT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >

            <p className="text-[#F4C77A] uppercase tracking-[4px] md:tracking-[8px] text-xs md:text-sm mb-4">
              About DreamNest
            </p>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1] leading-tight">
              Crafted Luxury
              <span className="block text-[#F4C77A]">
                For Modern Living
              </span>
            </h2>

            <p className="mt-6 text-[#B7A18F] text-base md:text-lg leading-relaxed">
              DreamNest Wood transforms ordinary spaces into
              extraordinary living experiences through premium
              interior design, luxury furniture, modular kitchens,
              lighting concepts and turnkey home solutions.
            </p>

            <p className="mt-5 text-[#B7A18F] text-base md:text-lg leading-relaxed">
              Every project reflects our dedication to quality,
              craftsmanship and timeless aesthetics, ensuring
              every home becomes a masterpiece.
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 md:mt-10">

              {[
                "2D & 3D Design",
                "Luxury Furniture",
                "Modular Kitchen",
                "POP Ceiling",
                "Lighting Design",
                "Curtains Work",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F4C77A]" />

                  <span className="text-[#FFF5E1] text-sm md:text-base">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-5 mt-10 md:mt-12">

              <div>
                <h3 className="text-3xl md:text-5xl font-bold text-[#F4C77A]">
                  500+
                </h3>

                <p className="text-[#B7A18F] mt-1">
                  Projects Completed
                </p>
              </div>

              <div>
                <h3 className="text-3xl md:text-5xl font-bold text-[#F4C77A]">
                  450+
                </h3>

                <p className="text-[#B7A18F] mt-1">
                  Happy Clients
                </p>
              </div>

            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">

              <button className="group px-6 md:px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 transition">
                Explore Projects

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition"
                />
              </button>

              <button className="px-6 md:px-8 py-4 border border-[#F4C77A]/30 text-[#FFF5E1] rounded-full hover:bg-[#F4C77A]/10 transition">
                Contact Us
              </button>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}