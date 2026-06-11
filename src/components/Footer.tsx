"use client";

import {
    
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#120904] border-t border-[#C89B63]/10">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/5 blur-[120px]" />

        <div className="absolute bottom-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-[#F4C77A]/5 blur-[120px]" />
      </div>

      <div className="relative z-10">

        {/* CTA SECTION */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 py-16 md:py-24 border-b border-[#C89B63]/10">

          <div className="text-center">

            <p className="uppercase tracking-[5px] md:tracking-[8px] text-[#F4C77A] text-xs md:text-sm">
              DreamNest Wood
            </p>

            <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1] leading-tight">
              Let's Build Your
              <span className="block text-[#F4C77A]">
                Dream Space
              </span>
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-[#B7A18F] text-sm md:text-lg">
              Luxury interiors designed with elegance,
              precision and timeless craftsmanship.
            </p>

            <button className="group mt-8 md:mt-10 px-6 md:px-8 py-4 bg-[#F4C77A] rounded-full text-black font-semibold flex items-center gap-2 md:gap-3 mx-auto hover:scale-105 transition">
              Book Free Consultation

              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
              />
            </button>

          </div>
        </div>

        {/* MAIN FOOTER */}
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 py-14 md:py-20">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">

            {/* BRAND */}
            <div>

              <h3 className="text-3xl md:text-4xl font-bold text-[#F4C77A]">
                DREAMNEST
              </h3>

              <h3 className="text-3xl md:text-4xl font-bold text-white">
                WOOD
              </h3>

              <p className="mt-5 text-[#B7A18F] leading-relaxed text-sm md:text-base">
                Transforming homes into luxurious living
                experiences through premium interior design
                and turnkey solutions.
              </p>

            </div>

            {/* QUICK LINKS */}
            <div>

              <h4 className="text-[#F4C77A] text-lg md:text-xl mb-5">
                Quick Links
              </h4>

              <ul className="space-y-3 text-[#B7A18F] text-sm md:text-base">

                <li>
                  <a href="#" className="hover:text-[#F4C77A]">
                    Home
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#F4C77A]">
                    About
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#F4C77A]">
                    Services
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#F4C77A]">
                    Portfolio
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[#F4C77A]">
                    Contact
                  </a>
                </li>

              </ul>

            </div>

            {/* SERVICES */}
            <div>

              <h4 className="text-[#F4C77A] text-lg md:text-xl mb-5">
                Services
              </h4>

              <ul className="space-y-3 text-[#B7A18F] text-sm md:text-base">

                <li>2D Design</li>
                <li>3D Design</li>
                <li>Furniture</li>
                <li>Kitchen Design</li>
                <li>Lighting</li>
                <li>Renovation</li>

              </ul>

            </div>

            {/* CONTACT */}
            <div>

              <h4 className="text-[#F4C77A] text-lg md:text-xl mb-5">
                Contact
              </h4>

              <div className="space-y-4 text-[#B7A18F] text-sm md:text-base">

                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-1" />
                  <span>+91 9537272095</span>
                </div>

                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-1" />
                  <span>info@dreamnestwood.com</span>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1" />
                  <span>
                    Gujarat,
                    India
                  </span>
                </div>

              </div>

              {/* SOCIALS */}
              <div className="flex gap-3 mt-6">

                <a
                  href="#"
                  className="w-11 h-11 rounded-full border border-[#C89B63]/20 flex items-center justify-center hover:bg-[#F4C77A] hover:text-black transition"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  className="w-11 h-11 rounded-full border border-[#C89B63]/20 flex items-center justify-center hover:bg-[#F4C77A] hover:text-black transition"
                >
                  <FaFacebookF size={18} />
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-[#C89B63]/10">

          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10 py-5">

            <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">

              <p className="text-[#8D7767] text-xs md:text-sm">
                © 2026 DreamNest Wood. All Rights Reserved.
              </p>

              <p className="text-[#8D7767] text-xs md:text-sm">
                Design Your Dream Space
              </p>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}