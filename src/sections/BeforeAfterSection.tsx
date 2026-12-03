"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MoveHorizontal } from "lucide-react";

const transformations = [
  {
    id: "living",
    tab: "01 · Living Room Makeover",
    title: "Luxury Living Room Makeover",
    subtitle: "3 BHK Residence • Bhavnagar • Completed in 42 Days",
    description:
      "Transformed a bare concrete shell into a warm, inviting living room with fluted oak paneling, custom false ceiling, recessed cove lighting, and bespoke seating.",
    before: "/images/before1.png",
    after: "/images/after1.png",
  },
  {
    id: "kitchen",
    tab: "02 · Modular Kitchen Upgrade",
    title: "Modern Modular Kitchen Upgrade",
    subtitle: "4 BHK Apartment • Ahmedabad • Completed in 28 Days",
    description:
      "Replaced a dated, cramped layout with a high-efficiency modular kitchen featuring BWP marine ply carcasses, soft-close drawers, quartz counters, and built-in chimney.",
    before: "/images/before2.png",
    after: "/images/after2.png",
  },
];

export default function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);

  const current = transformations[activeIndex];

  return (
    <section
      id="before-after"
      className="relative py-20 md:py-28 bg-[#F8F6F2] overflow-hidden border-t border-[#E7DCC8]/70"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-[#C89B63] uppercase tracking-[6px] text-xs md:text-sm font-medium">
              Interactive Comparison
            </p>
            <h2 className="mt-3 font-editorial text-4xl md:text-6xl font-semibold text-[#1A1A1A] leading-tight">
              Incredible{" "}
              <span className="italic font-normal text-[#C89B63]">
                Transformations
              </span>
            </h2>
          </div>

          {/* Project Switcher Tabs */}
          <div className="flex flex-wrap gap-3">
            {transformations.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(52);
                }}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold transition-all border ${
                  activeIndex === idx
                    ? "bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-md"
                    : "bg-white text-[#1A1A1A] border-[#E7DCC8] hover:border-[#C89B63]"
                }`}
              >
                {item.tab}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Split Comparison Card */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-[34px] bg-white border border-[#E7DCC8] p-4 md:p-6 shadow-[0_20px_70px_rgba(0,0,0,0.06)]"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Drag Slider Canvas */}
            <div className="lg:col-span-8 relative h-[320px] sm:h-[420px] md:h-[480px] rounded-[24px] overflow-hidden select-none">
              {/* AFTER (Base Full Image) */}
              <Image
                src={current.after}
                alt={`${current.title} After`}
                fill
                className="object-cover"
              />

              {/* BEFORE (Clipped Overlay) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <Image
                  src={current.before}
                  alt={`${current.title} Before`}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute top-4 left-4 z-10 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#1A1A1A] text-xs font-bold tracking-[2px] border border-[#E7DCC8]">
                BEFORE
              </span>
              <span className="pointer-events-none absolute top-4 right-4 z-10 px-4 py-1.5 rounded-full bg-[#C89B63] text-white text-xs font-bold tracking-[2px] shadow">
                AFTER
              </span>

              {/* Vertical Divider & Drag Handle */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#C89B63] border-2 border-white text-white flex items-center justify-center shadow-xl">
                  <MoveHorizontal size={18} />
                </div>
              </div>

              {/* Accessible Range Input */}
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                aria-label="Slide to compare before and after"
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
              />
            </div>

            {/* Project Editorial Details */}
            <div className="lg:col-span-4 p-3 md:p-5 flex flex-col justify-between">
              <div>
                <p className="text-xs uppercase tracking-[3px] text-[#C89B63] font-semibold">
                  {current.subtitle}
                </p>

                <h3 className="mt-3 font-editorial text-3xl md:text-4xl font-semibold text-[#1A1A1A] leading-tight">
                  {current.title}
                </h3>

                <div className="w-12 h-[2px] bg-[#C89B63] my-5" />

                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {current.description}
                </p>

                <p className="mt-5 text-xs text-gray-400 uppercase tracking-[2px]">
                  ← Drag slider to compare →
                </p>
              </div>

              <Link
                href="/portfolio"
                className="group mt-8 inline-flex items-center gap-2 text-[#1A1A1A] font-semibold hover:text-[#C89B63] transition-colors"
              >
                View Full Project
                <ArrowRight
                  size={18}
                  className="text-[#C89B63] group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
