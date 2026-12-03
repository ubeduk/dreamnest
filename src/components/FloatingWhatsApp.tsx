"use client";

import { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";

const WHATSAPP_CONTACTS = [
  {
    label: "Primary Studio",
    number: "+91 9537272095",
    digits: "919537272095",
  },
  {
    label: "Design Desk",
    number: "+91 9979909315",
    digits: "919979909315",
  },
];

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-50">
      {open && (
        <div className="mb-3 w-72 rounded-3xl bg-white border border-[#E7DCC8] shadow-[0_20px_60px_rgba(0,0,0,0.16)] p-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E7DCC8]">
            <div>
              <p className="text-xs uppercase tracking-[2.5px] text-[#C89B63] font-semibold">
                WhatsApp Connect
              </p>
              <p className="text-sm font-bold text-[#1A1A1A] mt-0.5">
                DreamNest Wood
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="w-7 h-7 rounded-full hover:bg-[#F8F6F2] flex items-center justify-center text-gray-500"
            >
              <X size={15} />
            </button>
          </div>

          <div className="mt-3 space-y-2">
            {WHATSAPP_CONTACTS.map((c) => (
              <a
                key={c.digits}
                href={`https://wa.me/${c.digits}?text=${encodeURIComponent(
                  "Hello DreamNest Wood! I'd like to discuss an interior design project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-[#F8F6F2] hover:bg-[#25D366]/10 border border-[#E7DCC8] hover:border-[#25D366]/40 transition"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[2px] text-gray-500 font-medium">
                    {c.label}
                  </p>
                  <p className="text-sm font-semibold text-[#1A1A1A]">
                    {c.number}
                  </p>
                </div>
                <ArrowUpRight size={16} className="text-[#25D366]" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Chat on WhatsApp"
        className="flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-white shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition-all duration-300"
      >
        <MessageCircle size={20} />
        <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
      </button>
    </div>
  );
}
