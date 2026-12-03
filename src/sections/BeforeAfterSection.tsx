"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const transformations = [
  {
    title: "Luxury Living Room Makeover",
    subtitle: "3 BHK Residence • Bhavnagar • Completed in 42 Days",
    description:
      "Transformed a bare concrete shell into a warm, inviting living room with fluted oak paneling, custom false ceiling, recessed cove lighting, and bespoke seating.",
    before: "/images/before1.png",
    after: "/images/after1.png",
  },
  {
    title: "Modern Modular Kitchen Upgrade",
    subtitle: "4 BHK Apartment • Ahmedabad • Completed in 28 Days",
    description:
      "Replaced a dated, cramped layout with a high-efficiency modular kitchen featuring BWP marine ply carcasses, soft-close drawers, quartz counters, and built-in chimney.",
    before: "/images/before2.png",
    after: "/images/after2.png",
  },
];

export default function BeforeAfterSection() {
  return (
    <section
      id="before-after"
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
            Before & After
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            Incredible
            <span className="block text-[#C89B63]">
              Transformations
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg leading-relaxed">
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
              className="overflow-hidden rounded-[32px] bg-white border border-[#E7DCC8] shadow-[0_10px_40px_rgba(0,0,0,0.05)] hover:shadow-[0_25px_80px_rgba(201,155,99,0.15)] transition-all duration-500"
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

                    <div className="absolute top-5 left-5 bg-white/90 backdrop-blur-md border border-[#E7DCC8] px-4 py-2 rounded-full shadow-md">
                      <span className="text-[#1A1A1A] text-sm font-medium">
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

                    <div className="absolute top-5 left-5 bg-[#C89B63] px-4 py-2 rounded-full shadow-lg">
                      <span className="text-white text-sm font-semibold">
                        AFTER
                      </span>
                    </div>

                  </div>
                </div>

              </div>

              {/* Content */}
              <div className="p-6 md:p-8">

                <p className="text-xs uppercase tracking-[3px] text-[#C89B63] font-medium mb-2">
                  {item.subtitle}
                </p>

                <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A]">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                <Link
                  href="/portfolio"
                  className="group mt-6 inline-flex items-center gap-2 text-[#C89B63] font-semibold hover:text-[#B8874A] transition"
                >

                  View Full Project

                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition"
                  />

                </Link>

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
          <Link
            href="/contact"
            className="inline-block px-10 py-4 bg-[#C89B63] text-white rounded-full font-semibold shadow-[0_10px_30px_rgba(201,155,99,0.25)] hover:scale-105 transition-all duration-300"
          >
            Start Your Transformation
          </Link>
        </motion.div>

      </div>
    </section>
  );
}