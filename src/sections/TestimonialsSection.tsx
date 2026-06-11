"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Patel",
    role: "Home Owner",
    review:
      "DreamNest Wood completely transformed our home. The craftsmanship, design quality, and attention to detail exceeded our expectations.",
  },
  {
    name: "Priya Shah",
    role: "Villa Owner",
    review:
      "The team delivered a stunning luxury interior exactly as promised. Every corner of our home now feels elegant and premium.",
  },
  {
    name: "Amit Mehta",
    role: "Business Owner",
    review:
      "Professional execution from start to finish. The modular kitchen and furniture quality are outstanding.",
  },
  {
    name: "Neha Joshi",
    role: "Apartment Owner",
    review:
      "Exceptional experience. Their design ideas and execution brought our dream home to life beautifully.",
  },
  {
    name: "Vikas Desai",
    role: "Home Owner",
    review:
      "Amazing work and timely delivery. The team handled everything professionally and the final outcome was fantastic.",
  },
  {
    name: "Riya Patel",
    role: "Luxury Residence",
    review:
      "One of the best interior design experiences we've had. Elegant designs with premium finishing.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-20 md:py-28 lg:py-32 bg-[#120904] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 w-[400px] h-[400px] bg-[#F4C77A]/5 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-[#F4C77A]/5 blur-[180px]" />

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
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            What Our
            <span className="block text-[#F4C77A]">
              Clients Say
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
            Trusted by hundreds of homeowners who transformed
            their spaces with DreamNest Wood.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16 md:mt-20">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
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
                delay: index * 0.1,
              }}
              whileHover={{
                y: -8,
              }}
              className="relative bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6 md:p-8"
            >
              {/* Quote Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                <Quote
                  size={26}
                  className="text-[#F4C77A]"
                />

              </div>

              {/* Rating */}
              <div className="flex gap-1 mt-5">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#F4C77A"
                    className="text-[#F4C77A]"
                  />
                ))}

              </div>

              {/* Review */}
              <p className="mt-5 text-[#B7A18F] leading-relaxed">
                "{item.review}"
              </p>

              {/* User */}
              <div className="mt-8 border-t border-[#C89B63]/10 pt-5">

                <h4 className="text-[#FFF5E1] font-semibold text-lg">
                  {item.name}
                </h4>

                <p className="text-[#F4C77A] text-sm mt-1">
                  {item.role}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

        {/* Bottom Banner */}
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
          <div className="bg-gradient-to-r from-[#2A120A] to-[#3D1D13] border border-[#F4C77A]/20 rounded-[30px] p-8 md:p-12 text-center">

            <h3 className="text-3xl md:text-5xl font-bold text-[#FFF5E1]">
              450+ Happy Clients
            </h3>

            <p className="mt-4 text-[#B7A18F] max-w-2xl mx-auto">
              Join hundreds of satisfied homeowners who trusted
              DreamNest Wood to create their dream interiors.
            </p>

            <button className="mt-8 px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
              Start Your Project
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}