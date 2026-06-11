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
    title: "Premium Craftsmanship",
    description:
      "Every project is executed with exceptional attention to detail and quality.",
    icon: Star,
  },
  {
    title: "End-to-End Solutions",
    description:
      "From design to installation, we manage every aspect of your project.",
    icon: ShieldCheck,
  },
  {
    title: "Luxury Designs",
    description:
      "Timeless interiors crafted to elevate your lifestyle and living spaces.",
    icon: Award,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="relative py-20 md:py-28 lg:py-32 bg-[#0f0a07] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#F4C77A]/5 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F4C77A]/5 blur-[180px]" />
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
          <p className="text-[#F4C77A] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Why Choose Us
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            Creating Luxury
            <span className="block text-[#F4C77A]">
              Beyond Expectations
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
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
                className="bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-5 md:p-8 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                  <Icon
                    size={28}
                    className="text-[#F4C77A]"
                  />

                </div>

                <h3 className="mt-5 text-3xl md:text-5xl font-bold text-[#F4C77A]">
                  {item.number}
                </h3>

                <p className="mt-2 text-[#FFF5E1] text-sm md:text-base">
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
                  y: -8,
                }}
                className="bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                  <Icon
                    size={30}
                    className="text-[#F4C77A]"
                  />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#FFF5E1]">
                  {feature.title}
                </h3>

                <p className="mt-4 text-[#B7A18F] leading-relaxed">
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
          <div className="rounded-[30px] bg-gradient-to-r from-[#2A120A] to-[#3D1D13] border border-[#F4C77A]/20 p-8 md:p-12 text-center">

            <h3 className="text-3xl md:text-5xl font-bold text-[#FFF5E1]">
              Ready To Create Your
              <span className="block text-[#F4C77A]">
                Dream Home?
              </span>
            </h3>

            <p className="mt-5 text-[#B7A18F] max-w-2xl mx-auto">
              Partner with DreamNest Wood and transform
              your vision into a luxurious reality.
            </p>

            <button className="mt-8 px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
              Get Free Consultation
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}