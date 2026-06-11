"use client";

import { motion } from "framer-motion";
import {
  PencilRuler,
  Sofa,
  Lightbulb,
  Paintbrush,
  Home,
  Hammer,
  LayoutGrid,
  Armchair,
  Lamp,
  Wrench,
  Building2,
  ChefHat,
} from "lucide-react";

const services = [
  {
    title: "2D Design",
    icon: PencilRuler,
  },
  {
    title: "3D Design",
    icon: LayoutGrid,
  },
  {
    title: "Complete Furniture",
    icon: Sofa,
  },
  {
    title: "POP Ceiling",
    icon: Building2,
  },
  {
    title: "Electric Work",
    icon: Wrench,
  },
  {
    title: "Lighting Work",
    icon: Lightbulb,
  },
  {
    title: "Sofa With Lounger",
    icon: Armchair,
  },
  {
    title: "Colour Work",
    icon: Paintbrush,
  },
  {
    title: "Complete Kitchen",
    icon: ChefHat,
  },
  {
    title: "Curtains Work",
    icon: Home,
  },
  {
    title: "Dining Table",
    icon: Lamp,
  },
  {
    title: "Home Renovation",
    icon: Hammer,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28 lg:py-32 bg-[#0f0a07] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-20 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >

          <p className="text-[#F4C77A] uppercase tracking-[5px] md:tracking-[8px] text-xs md:text-sm">
            Our Services
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            Luxury Interior
            <span className="block text-[#F4C77A]">
              Solutions
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg leading-relaxed">
            From concept to completion, we provide
            comprehensive interior design and turnkey
            solutions tailored to your lifestyle.
          </p>

        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 mt-14 md:mt-20">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.05,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group relative"
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-[#F4C77A]/10 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500" />

                {/* Card */}
                <div className="relative h-full bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6 md:p-8 overflow-hidden">

                  {/* Corner Decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#F4C77A]/5 rounded-bl-full" />

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-[#F4C77A]/10 border border-[#F4C77A]/20 flex items-center justify-center">

                    <Icon
                      size={28}
                      className="text-[#F4C77A]"
                    />

                  </div>

                  {/* Title */}
                  <h3 className="mt-6 text-xl md:text-2xl font-semibold text-[#FFF5E1]">
                    {service.title}
                  </h3>

                  {/* Line */}
                  <div className="mt-5 w-12 h-[2px] bg-[#F4C77A] transition-all duration-500 group-hover:w-24" />

                  {/* Description */}
                  <p className="mt-5 text-[#B7A18F] text-sm md:text-base leading-relaxed">
                    Premium craftsmanship and
                    elegant execution tailored to
                    modern luxury living.
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Bottom CTA */}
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
          transition={{
            delay: 0.3,
          }}
          className="text-center mt-16 md:mt-24"
        >

          <button className="px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
            Get Free Consultation
          </button>

        </motion.div>

      </div>
    </section>
  );
}