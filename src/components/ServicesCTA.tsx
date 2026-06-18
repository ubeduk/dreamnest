"use client";

import { ArrowRight } from "lucide-react";

export default function ServicesCTA() {
  return (
    <section className="py-28 bg-[#120904]">

      <div className="max-w-5xl mx-auto px-6">

        <div className="rounded-[40px] border border-[#F4C77A]/10 bg-black/20 p-10 md:p-16 text-center">

          <p className="text-[#F4C77A] uppercase tracking-[6px]">
            Let's Build Together
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white mt-6">
            Ready To Design
            <span className="block text-[#F4C77A]">
              Your Dream Space?
            </span>
          </h2>

          <p className="text-neutral-400 mt-6 max-w-2xl mx-auto">
            Schedule a free consultation and discover how
            DreamNest can transform your home into a luxury masterpiece.
          </p>

          <button className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
            Get Free Consultation

            <ArrowRight size={18} />
          </button>

        </div>

      </div>

    </section>
  );
}