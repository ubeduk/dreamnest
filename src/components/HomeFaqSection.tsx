"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export const HOME_FAQS = [
  {
    question: "Which cities in Gujarat does DreamNest Wood serve?",
    answer:
      "DreamNest Wood is based in Bhavnagar, Gujarat and delivers turnkey residential and commercial interior projects across Bhavnagar, Ahmedabad, Surat, Vadodara, Rajkot, and Gandhinagar.",
  },
  {
    question:
      "How long does DreamNest Wood take to complete a home interior project?",
    answer:
      "Turnkey apartment and villa interiors are typically completed in 45 days from design sign-off, backed by factory CNC fabrication and dedicated on-site supervision.",
  },
  {
    question: "What materials and warranty does DreamNest Wood provide?",
    answer:
      "We build with BWP marine-grade plywood, HDHMR boards, and German soft-close hardware, backed by a 10-year structural warranty and transparent itemized BOQ pricing.",
  },
  {
    question: "Do you provide a free 2D layout and estimate before starting?",
    answer:
      "Yes. Share your floor plan on our Contact page or via WhatsApp (+91 9537272095 / +91 9979909315) to receive a complimentary 2D space plan and itemized BOQ estimate.",
  },
];

export default function HomeFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-24 bg-[#F8F6F2] border-t border-[#E7DCC8]/70">
      <div className="max-w-5xl mx-auto px-5 md:px-8 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-[#C89B63] uppercase tracking-[6px] text-xs md:text-sm font-medium">
            Quick Answers
          </p>
          <h2 className="mt-3 font-editorial text-4xl md:text-5xl font-semibold text-[#1A1A1A]">
            Frequently Asked{" "}
            <span className="italic font-normal text-[#C89B63]">Questions</span>
          </h2>
        </div>

        <div className="divide-y divide-[#E7DCC8] border-y border-[#E7DCC8] bg-white rounded-[28px] px-6 md:px-10 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="py-5 md:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-editorial text-xl md:text-2xl font-semibold text-[#1A1A1A]">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#F8F6F2] border border-[#E7DCC8] flex items-center justify-center shrink-0 text-[#C89B63]">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <p className="mt-3 text-gray-600 text-sm md:text-base leading-relaxed pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
