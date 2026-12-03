"use client";

import { motion } from "framer-motion";
import {
  Award,
  Users,
  Briefcase,
  Sparkles,
  ShieldCheck,
  Star,
} from "lucide-react";

const stats = [
  {
    number: "500+",
    title: "Projects Completed",
    icon: Briefcase,
  },
  {
    number: "450+",
    title: "Happy Clients",
    icon: Users,
  },
  {
    number: "10+",
    title: "Years Experience",
    icon: Award,
  },
  {
    number: "2000+",
    title: "Design Variations",
    icon: Sparkles,
  },
];

const features = [
  {
    title: "10-Year Structural Warranty",
    description:
      "We build exclusively with BWP marine-grade plywood, HDHMR boards, and German soft-close hardware backed by a 10-year warranty.",
    icon: Star,
  },
  {
    title: "End-to-End Turnkey Delivery",
    description:
      "From 2D/3D design and civil work to factory-finished furniture, lighting, and soft furnishings—one dedicated team handles it all.",
    icon: ShieldCheck,
  },
  {
    title: "Transparent Pricing & 45-Day Handover",
    description:
      "Itemized BOQ quotes with zero hidden charges and milestone-tracked execution so you move in on schedule.",
    icon: Award,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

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
          className="text-center"
        >
          <p className="text-[#C89B63] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            Creating Luxury
            <span className="block text-[#C89B63]">
              Beyond Expectations
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg">
            We combine creativity, innovation and
            craftsmanship to deliver extraordinary interiors.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 mt-16 md:mt-20">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 40,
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
                  y: -8,
                }}
                className="bg-white border border-[#E7DCC8] rounded-3xl p-6 md:p-8 text-center shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(201,155,99,0.12)] transition-all duration-500"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                  <Icon
                    size={28}
                    className="text-[#C89B63]"
                  />

                </div>

                <h3 className="mt-5 text-3xl md:text-5xl font-bold text-[#C89B63]">
                  {item.number}
                </h3>

                <p className="mt-2 text-[#1A1A1A] text-sm md:text-base">
                  {item.title}
                </p>

              </motion.div>
            );
          })}

        </div>

        {/* Features */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mt-16 md:mt-20">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -10,
                }}
                className="bg-white border border-[#E7DCC8] rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(201,155,99,0.12)] transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                  <Icon
                    size={30}
                    className="text-[#C89B63]"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#1A1A1A]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

        {/* CTA Banner */}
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
          className="mt-16 md:mt-20"
        >
          <div className="rounded-[35px] bg-gradient-to-r from-[#C89B63] to-[#D9B07A] p-8 md:p-14 text-center shadow-[0_20px_80px_rgba(201,155,99,0.25)]">

            <h3 className="text-3xl md:text-5xl font-bold text-white">
              Ready To Create Your
              <span className="block">
                Dream Home?
              </span>
            </h3>

            <p className="mt-5 text-white/90 max-w-2xl mx-auto text-base md:text-lg">
              Partner with DreamNest Wood and transform
              your vision into a luxurious reality.
            </p>

            <button className="mt-8 px-8 py-4 bg-white text-[#C89B63] rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
              Get Free Consultation
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}