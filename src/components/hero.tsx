"use client";

import { motion } from "framer-motion";
import HeroScene from "./hero-scene";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">

      {/* Three.js Scene */}
      <HeroScene />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      {/* Luxury Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0a07] via-[#0f0a07]/70 to-transparent z-10" />

      {/* Golden Glow */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#F4C77A]/10 blur-[180px] rounded-full z-10" />

      {/* Content */}
      <div className="relative z-20">

        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

          {/* Push content below navbar */}
          <div className="pt-[50px] md:pt-[80px] lg:pt-[50px]">


            {/* Main Heading */}
            <motion.div
              initial={{
                opacity: 0,
                y: 80,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
            >
              <h1 className="font-black leading-[0.85]">

                <span className="block text-white text-[60px] sm:text-[80px] md:text-[100px] lg:text-[130px] xl:text-[150px]">
                  DREAMNEST
                </span>

                <span className="block text-[#F4C77A] text-[60px] sm:text-[80px] md:text-[100px] lg:text-[130px] xl:text-[150px]">
                  WOOD
                </span>

              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.5,
              }}
              className="max-w-2xl text-base md:text-lg lg:text-xl text-neutral-300 mt-8 leading-relaxed"
            >
              Transforming houses into timeless luxury living
              experiences through premium craftsmanship,
              modern aesthetics and exceptional turnkey
              execution.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.8,
              }}
              className="flex flex-col sm:flex-row gap-4 mt-10"
            >
              <button className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#F4C77A] text-black font-bold hover:scale-105 transition-all">

                Explore Projects

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition"
                />

              </button>

              <button className="group flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/20 backdrop-blur-xl text-white hover:bg-white/10 transition">

                <Play size={16} />

                Watch Showreel

              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1,
              }}
              className="grid grid-cols-2 md:flex gap-8 md:gap-12 mt-16"
            >
           
            </motion.div>

          </div>

        </div>

      </div>

      {/* Featured Offer */}
      <div className="absolute bottom-10 right-10 z-30 hidden xl:block">

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 w-[320px]">

          <p className="text-[#F4C77A] text-xs tracking-[4px] uppercase mb-3">
            Featured Offer
          </p>

          <h3 className="text-white text-2xl font-bold">
            Free Chimney &
            Smart Lock
          </h3>

          <p className="text-neutral-400 mt-3">
            Available with selected DreamNest luxury packages.
          </p>

        </div>

      </div>

    </section>
  );
}

