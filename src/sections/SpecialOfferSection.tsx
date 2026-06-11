"use client";

import { motion } from "framer-motion";
import { Gift, ShieldCheck, Flame } from "lucide-react";

export default function SpecialOfferSection() {
  return (
    <section className="relative py-20 md:py-28 lg:py-32 bg-[#0f0a07] overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/10 blur-[180px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[30px] md:rounded-[40px] border border-[#C89B63]/20 bg-gradient-to-br from-[#1A0D08] to-[#2A120A]"
        >

          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-[#F4C77A]/10 blur-[120px]" />

          <div className="absolute bottom-0 left-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-[#F4C77A]/10 blur-[120px]" />

          <div className="relative p-8 md:p-12 lg:p-20">

            {/* Top Badge */}

            <div className="flex justify-center">

              <div className="inline-flex items-center gap-3 bg-[#F4C77A]/10 border border-[#F4C77A]/20 rounded-full px-5 py-3">

                <Gift
                  size={18}
                  className="text-[#F4C77A]"
                />

                <span className="uppercase tracking-[3px] text-[#F4C77A] text-xs md:text-sm">
                  Limited Time Offer
                </span>

              </div>

            </div>

            {/* Heading */}

            <div className="text-center mt-8">

              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1] leading-tight">
                Special
                <span className="block text-[#F4C77A]">
                  DreamNest Offer
                </span>
              </h2>

              <p className="max-w-2xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
                Book your luxury interior project today and
                enjoy exclusive complimentary benefits.
              </p>

            </div>

            {/* Offer Cards */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 md:mt-16">

              {/* Chimney */}

              <motion.div
                whileHover={{
                  y: -8,
                }}
                className="group bg-[#120904]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6 md:p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                  <Flame
                    size={30}
                    className="text-[#F4C77A]"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#FFF5E1]">
                  Free Chimney
                </h3>

                <p className="mt-3 text-[#B7A18F]">
                  Premium kitchen chimney included with
                  selected interior packages.
                </p>

              </motion.div>

              {/* Smart Lock */}

              <motion.div
                whileHover={{
                  y: -8,
                }}
                className="group bg-[#120904]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6 md:p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                  <ShieldCheck
                    size={30}
                    className="text-[#F4C77A]"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#FFF5E1]">
                  Free Smart Lock
                </h3>

                <p className="mt-3 text-[#B7A18F]">
                  Enhance your home security with a
                  complimentary smart lock installation.
                </p>

              </motion.div>

            </div>

            {/* CTA */}

            <div className="text-center mt-12 md:mt-16">

              <button className="px-8 md:px-10 py-4 md:py-5 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition-all duration-300">
                Claim Your Offer
              </button>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}