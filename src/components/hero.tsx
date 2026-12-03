"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const stats = [
  { value: "500+", label: "Projects" },
  { value: "450+", label: "Clients" },
  { value: "10+", label: "Years" },
  { value: "2000+", label: "Designs" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#F8F6F2] flex items-center"
    >
      {/* Subtle Architectural Grid Lines */}
      <div className="pointer-events-none absolute inset-0 max-w-7xl mx-auto border-x border-[#E7DCC8]/50" />
      <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] bg-[#C89B63]/10 blur-[180px]" />

      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 md:px-8 lg:px-10 pt-32 md:pt-36 pb-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-6">
            {/* Company Name Masthead */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-xl md:text-2xl font-extrabold tracking-[0.18em] uppercase text-[#1A1A1A] leading-none">
                DreamNest <span className="text-[#C89B63]">Wood</span>
              </p>
              <div className="flex items-center gap-3 mt-3">
                <span className="w-10 h-[1.5px] bg-[#C89B63]" />
                <span className="text-[11px] md:text-xs uppercase tracking-[4px] text-gray-500 font-medium">
                  Luxury Interior Studio · Est. 2015
                </span>
              </div>
            </motion.div>

            {/* Editorial Serif Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-8 font-editorial font-semibold tracking-tight text-[#1A1A1A] text-6xl sm:text-7xl lg:text-[88px] leading-[0.94]"
            >
              Crafted
              <span className="block italic font-normal text-[#C89B63]">
                Luxury
              </span>
              Living
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="max-w-lg text-gray-600 text-base md:text-lg mt-7 leading-relaxed"
            >
              We design extraordinary interiors that blend elegance, comfort and
              timeless craftsmanship. Creating homes that inspire every day.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mt-9"
            >
              <Link
                href="/portfolio"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#1A1A1A] text-white font-semibold hover:bg-[#C89B63] transition-colors duration-300 shadow-lg"
              >
                Explore Projects
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                href="#before-after"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white border border-[#E7DCC8] text-[#1A1A1A] font-medium hover:border-[#C89B63] transition-colors"
              >
                <Play size={15} className="text-[#C89B63]" />
                View Transformations
              </Link>
            </motion.div>

            {/* Architectural Hairline Stats Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-8 border-t border-[#E7DCC8]"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <h3 className="font-editorial text-3xl md:text-4xl font-semibold text-[#C89B63] leading-none">
                    {stat.value}
                  </h3>
                  <p className="text-gray-500 text-xs uppercase tracking-[2.5px] mt-2 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT GALLERY SHOWCASE COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="lg:col-span-6 relative"
          >
            {/* Offset Architectural Frame */}
            <div className="hidden md:block absolute -inset-4 translate-x-3 translate-y-3 rounded-[40px] border border-[#C89B63]/35 pointer-events-none" />

            <div className="relative h-[480px] md:h-[640px] rounded-[36px] overflow-hidden shadow-[0_35px_100px_rgba(26,26,26,0.14)] border border-[#E7DCC8]">
              <Image
                src="/images/ChatGPT Image Jun 18, 2026, 03_58_57 PM.png"
                alt="DreamNest Wood Timeless Interior"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              {/* Floating Glassmorphic Caption */}
              <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8 bg-white/15 backdrop-blur-xl border border-white/25 rounded-3xl p-6 text-white">
                <span className="text-[11px] uppercase tracking-[3.5px] text-[#E7DCC8] font-medium">
                  Premium Collection
                </span>
                <h3 className="font-editorial text-3xl md:text-4xl font-semibold mt-1.5">
                  Timeless Interior
                </h3>
                <p className="text-white/85 text-sm mt-2 max-w-md">
                  Elegant handcrafted wood interiors designed for luxury living
                  spaces.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
