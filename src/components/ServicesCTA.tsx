"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesCTA() {
  return (
    <section className="py-28 bg-[#FDFBF7]">

      <div className="max-w-5xl mx-auto px-6">

        <div className="rounded-[40px] border border-[#D4A44A]/20 bg-white shadow-xl p-10 md:p-16 text-center">

          <p className="text-[#C8922E] uppercase tracking-[6px] font-medium">
            Let's Build Together
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-[#1B1B1B] mt-6">
            Ready To Design
            <span className="block text-[#C8922E]">
              Your Dream Space?
            </span>
          </h2>

          <p className="text-neutral-600 mt-6 max-w-2xl mx-auto text-lg">
            Schedule a free consultation and discover how
            DreamNest can transform your home into a luxury masterpiece.
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-[#C8922E] text-white rounded-full font-semibold hover:scale-105 hover:bg-[#B6811E] transition-all duration-300 shadow-lg"
          >
            Get Free Consultation
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>

    </section>
  );
}