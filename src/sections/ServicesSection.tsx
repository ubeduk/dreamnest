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
  { title: "2D Design", icon: PencilRuler },
  { title: "3D Design", icon: LayoutGrid },
  { title: "Complete Furniture", icon: Sofa },
  { title: "POP Ceiling", icon: Building2 },
  { title: "Electric Work", icon: Wrench },
  { title: "Lighting Work", icon: Lightbulb },
  { title: "Sofa With Lounger", icon: Armchair },
  { title: "Colour Work", icon: Paintbrush },
  { title: "Complete Kitchen", icon: ChefHat },
  { title: "Curtains Work", icon: Home },
  { title: "Dining Table", icon: Lamp },
  { title: "Home Renovation", icon: Hammer },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-20 left-0 w-[400px] h-[400px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#C89B63]/10 blur-[180px]" />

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
          <p className="text-[#C89B63] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Our Services
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            Luxury Interior
            <span className="block text-[#C89B63]">
              Solutions
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg leading-relaxed">
            From concept to completion, we provide
            comprehensive interior design and turnkey
            solutions tailored to your lifestyle.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 md:mt-20">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{
                  opacity: 0,
                  y: 50,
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
                <div className="absolute inset-0 bg-[#C89B63]/10 blur-2xl opacity-0 group-hover:opacity-100 transition duration-500 rounded-3xl" />

                {/* Card */}
                <div className="relative h-full bg-white border border-[#E7DCC8] rounded-3xl p-6 md:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(201,155,99,0.15)] transition-all duration-500">

                  {/* Corner Decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-[#C89B63]/5 rounded-bl-full" />

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-[#C89B63]/10 border border-[#C89B63]/20 flex items-center justify-center">

                    <Icon
                      size={30}
                      className="text-[#C89B63]"
                    />

                  </div>

                  {/* Title */}
                  <h3 className="mt-6 text-xl md:text-2xl font-semibold text-[#1A1A1A]">
                    {service.title}
                  </h3>

                  {/* Divider */}
                  <div className="mt-5 w-12 h-[2px] bg-[#C89B63] transition-all duration-500 group-hover:w-24" />

                  {/* Description */}
                  <p className="mt-5 text-gray-600 text-sm md:text-base leading-relaxed">
                    Premium craftsmanship and elegant
                    execution tailored to modern luxury
                    living spaces.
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
            delay: 0.2,
          }}
          className="text-center mt-20"
        >
          <button className="px-10 py-4 bg-[#C89B63] text-white rounded-full font-semibold shadow-[0_10px_30px_rgba(201,155,99,0.25)] hover:scale-105 transition-all duration-300">
            Get Free Consultation
          </button>
        </motion.div>

      </div>
    </section>
  );
}