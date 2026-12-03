"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star, Sparkles, Compass, Layers } from "lucide-react";

const pillars = [
  {
    eyebrow: "01 · Our Studio",
    title: "Crafted Since 2015",
    summary:
      "BWP marine-grade plywood, German soft-close hardware, and a 10-year structural warranty across Gujarat.",
    href: "/about",
    cta: "Our Story",
    icon: Sparkles,
  },
  {
    eyebrow: "02 · Turnkey Services",
    title: "Design To Handover",
    summary:
      "2D & 3D visualization, modular kitchens, bespoke wardrobes, POP ceilings, and architectural lighting.",
    href: "/services",
    cta: "Explore Services",
    icon: Layers,
  },
  {
    eyebrow: "03 · 6-Step Workflow",
    title: "45-Day Precision",
    summary:
      "Transparent itemized BOQ, factory CNC fabrication, and dedicated on-site supervision from day one.",
    href: "/process",
    cta: "See Process",
    icon: Compass,
  },
];

export default function HomeExperienceBento() {
  return (
    <section className="relative py-20 md:py-28 bg-[#F8F6F2] overflow-hidden border-t border-[#E7DCC8]/70">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[#C89B63] uppercase tracking-[6px] text-xs md:text-sm font-medium">
              The DreamNest Standard
            </p>
            <h2 className="mt-3 font-editorial text-4xl md:text-6xl font-semibold text-[#1A1A1A] leading-tight">
              Everything Your Home{" "}
              <span className="italic font-normal text-[#C89B63]">
                Deserves
              </span>
            </h2>
          </div>

          <p className="max-w-md text-gray-600 text-sm md:text-base leading-relaxed">
            A curated glimpse into how we design and deliver turnkey luxury
            interiors—explore each dedicated page for full details.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Portfolio Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 relative rounded-[32px] overflow-hidden border border-[#E7DCC8] min-h-[380px] md:min-h-[450px] group shadow-[0_15px_50px_rgba(0,0,0,0.06)]"
          >
            <Image
              src="/images/living room.png"
              alt="DreamNest Luxury Living Room"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

            <div className="relative z-10 h-full flex flex-col justify-between p-7 md:p-10">
              <div className="flex items-center justify-between">
                <span className="px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs uppercase tracking-[3px]">
                  Selected Works
                </span>
                <span className="text-white/85 text-xs uppercase tracking-[2px] font-medium">
                  500+ Homes
                </span>
              </div>

              <div>
                <h3 className="font-editorial text-3xl md:text-5xl font-semibold text-white leading-tight">
                  Signature Residences Across Gujarat
                </h3>
                <p className="mt-3 text-white/85 text-sm md:text-base max-w-lg">
                  Browse living rooms, modular kitchens, master suites, and
                  custom wardrobes from Bhavnagar, Ahmedabad, Surat, and beyond.
                </p>
                <Link
                  href="/portfolio"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C89B63] text-white font-semibold text-sm hover:bg-white hover:text-[#1A1A1A] transition-colors shadow-lg"
                >
                  View Full Portfolio
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Featured Client Story Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-5 rounded-[32px] bg-white border border-[#E7DCC8] p-7 md:p-10 flex flex-col justify-between shadow-[0_15px_50px_rgba(0,0,0,0.04)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[#C89B63] text-xs uppercase tracking-[4px] font-semibold">
                  Client Voices
                </span>
                <div className="flex items-center gap-1 text-[#C89B63]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#C89B63" />
                  ))}
                </div>
              </div>

              <span className="block font-editorial text-6xl text-[#C89B63]/30 leading-none mt-4">
                &ldquo;
              </span>

              <p className="font-editorial italic text-[#1A1A1A] text-2xl md:text-[26px] leading-snug -mt-3">
                DreamNest Wood transformed our bare flat into a warm, luxury
                home in 45 days. The fluted wood paneling and 3D-to-reality
                accuracy were remarkable.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7DCC8] flex items-center justify-between gap-4">
              <div>
                <p className="font-bold text-[#1A1A1A]">Rahul Patel</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  3 BHK Turnkey · Bhavnagar
                </p>
              </div>

              <Link
                href="/testimonials"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C89B63] hover:text-[#1A1A1A] transition-colors"
              >
                All Stories
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </motion.div>

          {/* Bottom 3 Compact Pillar Cards */}
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="lg:col-span-4 group rounded-[28px] bg-white border border-[#E7DCC8] p-7 hover:border-[#C89B63] hover:shadow-[0_20px_60px_rgba(201,155,99,0.12)] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[3px] text-[#C89B63] font-semibold">
                      {item.eyebrow}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#F8F6F2] border border-[#E7DCC8] flex items-center justify-center group-hover:bg-[#C89B63] group-hover:border-[#C89B63] transition-colors">
                      <Icon
                        size={18}
                        className="text-[#C89B63] group-hover:text-white transition-colors"
                      />
                    </div>
                  </div>

                  <h3 className="mt-5 font-editorial text-3xl font-semibold text-[#1A1A1A]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1A1A1A] group-hover:text-[#C89B63] transition-colors"
                >
                  {item.cta}
                  <ArrowUpRight size={16} className="text-[#C89B63]" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
