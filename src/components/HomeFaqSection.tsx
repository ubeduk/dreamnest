"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { HOME_FAQS } from "@/lib/seo";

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
