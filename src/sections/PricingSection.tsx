"use client";

import { motion } from "framer-motion";
import {
  Check,
  Crown,
} from "lucide-react";

const pricingPlans = [
  {
    title: "2 BHK",
    price: "₹9,00,000",
    featured: false,
    features: [
      "2D & 3D Design",
      "Premium Furniture",
      "Modular Kitchen",
      "Lighting Design",
      "Curtains Work",
      "Installation",
    ],
  },
  {
    title: "3 BHK",
    price: "₹13,00,000",
    featured: true,
    features: [
      "Luxury Interior Design",
      "Premium Furniture",
      "Modular Kitchen",
      "POP Ceiling",
      "Lighting & Electrical",
      "Complete Execution",
    ],
  },
  {
    title: "4 BHK",
    price: "₹15,00,000",
    featured: false,
    features: [
      "Luxury Interior Design",
      "Custom Furniture",
      "Premium Kitchen",
      "Smart Home Ready",
      "Designer Lighting",
      "Turnkey Solution",
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative py-20 md:py-28 lg:py-32 bg-[#120904] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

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
          transition={{ duration: 0.7 }}
          className="text-center"
        >

          <p className="text-[#F4C77A] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Pricing Plans
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            Luxury Packages
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
            Choose the perfect package for your dream home
            and experience luxury craftsmanship.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16 md:mt-20">

          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.title}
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
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
              }}
              className={`relative rounded-[30px] overflow-hidden border ${
                plan.featured
                  ? "border-[#F4C77A]"
                  : "border-[#C89B63]/20"
              }`}
            >

              {/* Featured Badge */}
              {plan.featured && (
                <div className="absolute top-5 right-5 z-20">

                  <div className="flex items-center gap-2 bg-[#F4C77A] text-black px-4 py-2 rounded-full text-xs font-semibold">

                    <Crown size={14} />

                    Most Popular

                  </div>

                </div>
              )}

              {/* Card */}
              <div
                className={`h-full p-8 md:p-10 backdrop-blur-xl ${
                  plan.featured
                    ? "bg-[#F4C77A]/10"
                    : "bg-[#1A0D08]/80"
                }`}
              >

                <h3 className="text-3xl font-bold text-[#FFF5E1]">
                  {plan.title}
                </h3>

                <div className="mt-6">

                  <span className="text-5xl md:text-6xl font-bold text-[#F4C77A]">
                    {plan.price}
                  </span>

                </div>

                <div className="w-full h-[1px] bg-[#C89B63]/20 my-8" />

                <div className="space-y-5">

                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <Check
                        size={18}
                        className="text-[#F4C77A]"
                      />

                      <span className="text-[#FFF5E1]">
                        {feature}
                      </span>
                    </div>
                  ))}

                </div>

                <button
                  className={`w-full mt-10 py-4 rounded-full font-semibold transition-all duration-300 ${
                    plan.featured
                      ? "bg-[#F4C77A] text-black hover:scale-105"
                      : "border border-[#F4C77A]/30 text-[#FFF5E1] hover:bg-[#F4C77A]/10"
                  }`}
                >
                  Get Free Consultation
                </button>

              </div>

            </motion.div>
          ))}

        </div>

        {/* Offer Banner */}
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
            delay: 0.4,
          }}
          className="mt-16 md:mt-20"
        >

          <div className="bg-gradient-to-r from-[#2A120A] to-[#3D1D13] border border-[#F4C77A]/20 rounded-[30px] p-8 text-center">

            <h3 className="text-2xl md:text-4xl font-bold text-[#FFF5E1]">
              🎁 Special Offer
            </h3>

            <p className="mt-4 text-[#B7A18F] text-base md:text-lg">
              Free Chimney + Smart Lock Included
              with Selected Packages.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
}