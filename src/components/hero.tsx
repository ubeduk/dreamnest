"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-[#F8F6F2]"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-[#C89B63]/10 blur-[180px]" />

      {/* Huge Background Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">

        <h1 className="text-[120px] md:text-[220px] lg:text-[320px] font-black text-[#C89B63]/5 leading-none select-none">
          WOOD
        </h1>

      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen pt-32 md:pt-36 pb-16">

          {/* LEFT CONTENT */}
          <div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-5"
            >
              <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0">
                <Image
                  src="/images/dreamnest-logo.png"
                  alt="DreamNest Wood"
                  fill
                  priority
                  className="object-contain drop-shadow-sm"
                />
              </div>

              <div className="h-12 w-[1.5px] bg-[#C89B63]/40" />

              <div>
                <p className="text-2xl md:text-3xl font-black tracking-[0.12em] uppercase text-[#1A1A1A] leading-none">
                  DreamNest <span className="text-[#C89B63]">Wood</span>
                </p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="w-8 h-[1.5px] bg-[#C89B63]" />
                  <span className="text-[11px] md:text-xs uppercase tracking-[4px] text-gray-500 font-medium">
                    Luxury Interior Studio · Est. 2015
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="mt-8"
            >
              <span className="block text-[#1A1A1A] text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9]">
                Crafted
              </span>

              <span className="block text-[#C89B63] text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9]">
                Luxury
              </span>

              <span className="block text-[#1A1A1A] text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9]">
                Living
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-xl text-gray-600 text-lg mt-8 leading-relaxed"
            >
              We design extraordinary interiors that blend
              elegance, comfort and timeless craftsmanship.
              Creating homes that inspire every day.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mt-10"
            >
              <Link
                href="/portfolio"
                className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#C89B63] text-white font-semibold hover:scale-105 transition"
              >

                Explore Projects

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition"
                />

              </Link>

              <Link
                href="#before-after"
                className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white border border-[#C89B63]/20 text-[#1A1A1A] shadow-sm hover:shadow-lg transition"
              >

                <Play size={16} />

                View Transformations

              </Link>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">

              <Stat value="500+" label="Projects" />
              <Stat value="450+" label="Clients" />
              <Stat value="10+" label="Years" />
              <Stat value="2000+" label="Designs" />

            </div>

          </div>

          {/* RIGHT IMAGE */}
         {/* RIGHT IMAGE */}
<motion.div
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="relative"
>
  {/* Glow */}
  <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#C89B63]/20 blur-[120px] rounded-full" />

  {/* Main Image */}
  <div className="relative h-[550px] md:h-[750px] rounded-[40px] overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.18)]">

    <Image
      src="/images/ChatGPT Image Jun 18, 2026, 03_58_57 PM.png"
      alt="Luxury Interior"
      fill
      priority
      className="object-cover"
    />

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

    {/* Bottom Content */}
    <div className="absolute bottom-10 left-10 z-20">
      <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white text-xs tracking-[3px] uppercase border border-white/20">
        Premium Collection
      </span>

      <h3 className="text-white text-3xl md:text-5xl font-bold mt-5">
        Timeless Interior
      </h3>

      <p className="text-white/80 mt-3 max-w-sm">
        Elegant handcrafted wood interiors designed
        for luxury living spaces.
      </p>
    </div>
  </div>


  
</motion.div>

        </div>

      </div>
    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div>
      <h3 className="text-[#C89B63] text-3xl font-bold">
        {value}
      </h3>

      <p className="text-gray-600 text-sm uppercase tracking-[2px] mt-1">
        {label}
      </p>
    </div>
  );
}