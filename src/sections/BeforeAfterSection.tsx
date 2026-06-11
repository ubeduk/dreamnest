"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const transformations = [
  {
    title: "Luxury Living Room",
    before: "/images/before-after/living-before.jpg",
    after: "/images/before-after/living-after.jpg",
  },
  {
    title: "Modern Kitchen",
    before: "/images/before-after/kitchen-before.jpg",
    after: "/images/before-after/kitchen-after.jpg",
  },
];

export default function BeforeAfterSection() {
  return (
    <section
      id="before-after"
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
            Before & After
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            Incredible
            <span className="block text-[#F4C77A]">
              Transformations
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
            See how DreamNest Wood transforms ordinary
            spaces into luxurious dream interiors.
          </p>
        </motion.div>

        {/* Transformation Cards */}
        <div className="space-y-12 mt-16 md:mt-20">

          {transformations.map((item, index) => (
            <motion.div
              key={item.title}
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
                delay: index * 0.15,
              }}
              className="overflow-hidden rounded-[30px] border border-[#C89B63]/20 bg-[#1A0D08]/80 backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">

                {/* Before */}
                <div className="relative">
                  <div className="relative h-[280px] md:h-[450px]">

                    <Image
                      src={item.before}
                      alt="Before"
                      fill
                      className="object-cover"
                    />

                    <div className="absolute top-5 left-5 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full">
                      <span className="text-white text-sm">
                        BEFORE
                      </span>
                    </div>

                  </div>
                </div>

                {/* After */}
                <div className="relative">
                  <div className="relative h-[280px] md:h-[450px]">

                    <Image
                      src={item.after}
                      alt="After"
                      fill
                      className="object-cover"
                    />

                    <div className="absolute top-5 left-5 bg-[#F4C77A] px-4 py-2 rounded-full">
                      <span className="text-black text-sm font-semibold">
                        AFTER
                      </span>
                    </div>

                  </div>
                </div>

              </div>

              {/* Content */}
              <div className="p-6 md:p-8">

                <h3 className="text-2xl md:text-3xl font-bold text-[#FFF5E1]">
                  {item.title}
                </h3>

                <p className="mt-3 text-[#B7A18F]">
                  Experience the dramatic transformation
                  delivered through premium design,
                  craftsmanship and luxury execution.
                </p>

                <button className="group mt-6 inline-flex items-center gap-2 text-[#F4C77A] font-medium">
                  View Full Project

                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition"
                  />
                </button>

              </div>

            </motion.div>
          ))}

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
          className="text-center mt-16 md:mt-20"
        >

          <button className="px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
            Start Your Transformation
          </button>

        </motion.div>

      </div>
    </section>
  );
}