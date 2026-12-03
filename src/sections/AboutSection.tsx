"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#C89B63]/10 blur-[150px]" />

        <div className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#C89B63]/10 blur-[150px]" />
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
            {/* Decorative Border */}
            <div className="absolute -inset-3 md:-inset-5 border border-[#C89B63]/20 rounded-[30px] md:rounded-[40px]" />

            {/* Main Image */}
            <div className="relative overflow-hidden rounded-[24px] md:rounded-[35px] shadow-[0_30px_80px_rgba(0,0,0,0.08)]">

              <Image
                src="/images/about_interior.png"
                alt="DreamNest Interior"
                width={800}
                height={1000}
                className="w-full h-[400px] md:h-[550px] lg:h-[650px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            </div>

            {/* Experience Card */}
            <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 bg-white shadow-2xl border border-[#E7DCC8] rounded-3xl p-5 md:p-7">

              <h3 className="text-4xl md:text-5xl font-bold text-[#C89B63]">
                10+
              </h3>

              <p className="text-xs md:text-sm text-[#1A1A1A] uppercase tracking-[3px] mt-1">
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

            <p className="text-[#C89B63] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm mb-4">
              About DreamNest
            </p>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A] leading-tight">
              Crafted Luxury
              <span className="block text-[#C89B63]">
                For Modern Living
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
              Founded in 2015 in Gujarat, DreamNest Wood transforms
              apartments, villas, and residences into bespoke living
              spaces through architectural planning, custom woodwork,
              modular kitchens, and complete turnkey execution.
            </p>

            <p className="mt-5 text-gray-600 text-base md:text-lg leading-relaxed">
              We craft every piece using BWP marine-grade plywood,
              German soft-close hardware, and factory-finished veneers
              backed by a 10-year structural warranty and dedicated
              on-site supervision.
            </p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 md:mt-10">

              {[
                "2D Space & 3D Photorealistic Views",
                "Factory-Finished Modular Kitchens",
                "Bespoke Wardrobes & Woodwork",
                "POP False Ceiling & Acoustic Panels",
                "Architectural & Ambient Lighting",
                "Soft Furnishings & Custom Curtains",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-[#C89B63]" />

                  <span className="text-[#1A1A1A] text-sm md:text-base">
                    {item}
                  </span>
                </div>
              ))}

            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-5 mt-10 md:mt-12">

              <div>
                <h3 className="text-3xl md:text-5xl font-bold text-[#C89B63]">
                  500+
                </h3>

                <p className="text-gray-600 mt-2">
                  Projects Completed
                </p>
              </div>

              <div>
                <h3 className="text-3xl md:text-5xl font-bold text-[#C89B63]">
                  450+
                </h3>

                <p className="text-gray-600 mt-2">
                  Happy Clients
                </p>
              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-10">

              <Link
                href="/portfolio"
                className="group px-6 md:px-8 py-4 bg-[#C89B63] text-white rounded-full font-semibold flex items-center justify-center gap-2 hover:scale-105 transition shadow-lg"
              >

                Explore Projects

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition"
                />

              </Link>

              <Link
                href="/contact"
                className="px-6 md:px-8 py-4 bg-white border border-[#C89B63]/20 text-[#1A1A1A] rounded-full hover:bg-[#F9F6F0] transition shadow-sm flex items-center justify-center"
              >
                Contact Us
              </Link>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}