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
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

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
            Testimonials
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            What Our
            <span className="block text-[#C89B63]">
              Clients Say
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg">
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
                y: -10,
              }}
              className="relative bg-white border border-[#E7DCC8] rounded-3xl p-6 md:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_rgba(201,155,99,0.12)] transition-all duration-500"
            >
              {/* Quote Icon */}
              <div className="w-14 h-14 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                <Quote
                  size={26}
                  className="text-[#C89B63]"
                />

              </div>

              {/* Rating */}
              <div className="flex gap-1 mt-5">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#C89B63"
                    className="text-[#C89B63]"
                  />
                ))}

              </div>

              {/* Review */}
              <p className="mt-5 text-gray-600 leading-relaxed">
                "{item.review}"
              </p>

              {/* User */}
              <div className="mt-8 border-t border-[#E7DCC8] pt-5">

                <h4 className="text-[#1A1A1A] font-semibold text-lg">
                  {item.name}
                </h4>

                <p className="text-[#C89B63] text-sm mt-1 font-medium">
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
          <div className="rounded-[35px] bg-gradient-to-r from-[#C89B63] to-[#D9B07A] p-8 md:p-14 text-center shadow-[0_20px_80px_rgba(201,155,99,0.25)]">

            <h3 className="text-3xl md:text-5xl font-bold text-white">
              450+ Happy Clients
            </h3>

            <p className="mt-5 text-white/90 max-w-2xl mx-auto text-base md:text-lg">
              Join hundreds of satisfied homeowners who trusted
              DreamNest Wood to create their dream interiors.
            </p>

            <button className="mt-8 px-8 py-4 bg-white text-[#C89B63] rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
              Start Your Project
            </button>

          </div>
        </motion.div>

      </div>
    </section>
  );
}