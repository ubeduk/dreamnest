"use client";

import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

export default function Footer({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="relative overflow-hidden bg-[#F8F6F2] border-t border-[#E7DCC8]">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#C89B63]/10 blur-[150px]" />

        <div className="absolute bottom-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#C89B63]/10 blur-[150px]" />

      </div>

      <div className="relative z-10">

        {/* CTA SECTION */}
        {showCta && (
          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24 border-b border-[#E7DCC8]">

            <div className="text-center">

              <p className="uppercase tracking-[6px] text-[#C89B63] text-xs md:text-sm font-medium">
                DreamNest Wood
              </p>

              <h2 className="mt-4 font-editorial text-4xl md:text-6xl lg:text-7xl font-semibold text-[#1A1A1A] leading-tight">
                Let's Build Your
                <span className="block italic font-normal text-[#C89B63]">
                  Dream Space
                </span>
              </h2>

              <p className="mt-5 max-w-2xl mx-auto text-gray-600 text-sm md:text-lg leading-relaxed">
                Luxury interiors designed with elegance,
                precision and timeless craftsmanship.
              </p>

              <Link
                href="/contact"
                className="group mt-8 md:mt-10 px-8 py-4 bg-[#C89B63] rounded-full text-white font-semibold inline-flex items-center gap-3 mx-auto hover:scale-105 transition-all duration-300 shadow-lg"
              >

                Book Free Consultation

                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                />

              </Link>

            </div>

          </div>
        )}

        {/* MAIN FOOTER */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 py-14 md:py-20">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

            {/* BRAND */}
            <div>

              <h3 className="text-3xl md:text-4xl font-black text-[#1A1A1A]">
                DREAMNEST
              </h3>

              <h3 className="text-3xl md:text-4xl font-black text-[#C89B63]">
                WOOD
              </h3>

              <p className="mt-5 text-gray-600 leading-relaxed text-sm md:text-base">
                Transforming homes into luxurious living
                experiences through premium interior design
                and turnkey solutions.
              </p>

            </div>

            {/* QUICK LINKS */}
            <div>

              <h4 className="text-[#1A1A1A] font-semibold text-lg md:text-xl mb-5">
                Quick Links
              </h4>

              <ul className="space-y-3 text-gray-600 text-sm md:text-base">

                <li>
                  <a
                    href="/"
                    className="hover:text-[#C89B63] transition"
                  >
                    Home
                  </a>
                </li>

                <li>
                  <a
                    href="/about"
                    className="hover:text-[#C89B63] transition"
                  >
                    About
                  </a>
                </li>

                <li>
                  <a
                    href="/services"
                    className="hover:text-[#C89B63] transition"
                  >
                    Services
                  </a>
                </li>

                <li>
                  <a
                    href="/portfolio"
                    className="hover:text-[#C89B63] transition"
                  >
                    Portfolio
                  </a>
                </li>

                <li>
                  <a
                    href="/contact"
                    className="hover:text-[#C89B63] transition"
                  >
                    Contact
                  </a>
                </li>

              </ul>

            </div>

            {/* SERVICES */}
            <div>

              <h4 className="text-[#1A1A1A] font-semibold text-lg md:text-xl mb-5">
                Services
              </h4>

              <ul className="space-y-3 text-gray-600 text-sm md:text-base">

                <li><Link href="/services" className="hover:text-[#C89B63] transition">2D &amp; 3D Design</Link></li>
                <li><Link href="/services" className="hover:text-[#C89B63] transition">Complete Furniture</Link></li>
                <li><Link href="/services" className="hover:text-[#C89B63] transition">Modular Kitchen</Link></li>
                <li><Link href="/services" className="hover:text-[#C89B63] transition">Architectural Lighting</Link></li>
                <li><Link href="/services" className="hover:text-[#C89B63] transition">POP False Ceiling</Link></li>
                <li><Link href="/services" className="hover:text-[#C89B63] transition">Turnkey Renovation</Link></li>

              </ul>

            </div>

            {/* CONTACT */}
            <div>

              <h4 className="text-[#1A1A1A] font-semibold text-lg md:text-xl mb-5">
                Contact
              </h4>

              <div className="space-y-4 text-gray-600 text-sm md:text-base">

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 rounded-xl bg-[#C89B63]/10 flex items-center justify-center shrink-0">
                    <Phone
                      size={18}
                      className="text-[#C89B63]"
                    />
                  </div>

                  <div className="pt-1 flex flex-col space-y-1">
                    <a
                      href="tel:+919537272095"
                      className="hover:text-[#C89B63] transition"
                    >
                      +91 9537272095
                    </a>
                    <a
                      href="tel:+919979909315"
                      className="hover:text-[#C89B63] transition"
                    >
                      +91 9979909315
                    </a>
                  </div>

                </div>

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 rounded-xl bg-[#C89B63]/10 flex items-center justify-center shrink-0">
                    <Mail
                      size={18}
                      className="text-[#C89B63]"
                    />
                  </div>

                  <span className="pt-2">
                    info@dreamnestwood.com
                  </span>

                </div>

                <div className="flex items-start gap-3">

                  <div className="w-10 h-10 rounded-xl bg-[#C89B63]/10 flex items-center justify-center shrink-0">
                    <MapPin
                      size={18}
                      className="text-[#C89B63]"
                    />
                  </div>

                  <span className="pt-2">
                    Gujarat, India
                  </span>

                </div>

              </div>

              {/* SOCIALS */}
              <div className="flex gap-4 mt-8">

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-white border border-[#E7DCC8] flex items-center justify-center text-[#1A1A1A] hover:bg-[#C89B63] hover:text-white transition-all duration-300 shadow-sm"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full bg-white border border-[#E7DCC8] flex items-center justify-center text-[#1A1A1A] hover:bg-[#C89B63] hover:text-white transition-all duration-300 shadow-sm"
                >
                  <FaFacebookF size={18} />
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-[#E7DCC8]">

          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 py-6">

            <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">

              <p className="text-gray-500 text-xs md:text-sm">
                © 2026 DreamNest Wood. All Rights Reserved.
              </p>

              <p className="text-gray-500 text-xs md:text-sm">
                Crafted With ❤️ For Luxury Living
              </p>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}