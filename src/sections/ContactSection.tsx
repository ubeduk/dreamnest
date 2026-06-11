"use client";

import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 lg:py-32 bg-[#0f0a07] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-[#F4C77A]/5 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#F4C77A]/5 blur-[180px]" />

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
          <p className="text-[#F4C77A] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Contact Us
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#FFF5E1]">
            Let's Create Your
            <span className="block text-[#F4C77A]">
              Dream Space
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-[#B7A18F] text-sm md:text-lg">
            Ready to transform your home into a luxurious
            masterpiece? Get in touch with DreamNest Wood.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mt-16 md:mt-20">

          {/* Contact Form */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            className="bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-[30px] p-6 md:p-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-[#FFF5E1]">
              Book Free Consultation
            </h3>

            <form className="space-y-5 mt-8">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full h-14 px-5 rounded-xl bg-[#120904] border border-[#C89B63]/20 text-white outline-none focus:border-[#F4C77A]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full h-14 px-5 rounded-xl bg-[#120904] border border-[#C89B63]/20 text-white outline-none focus:border-[#F4C77A]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full h-14 px-5 rounded-xl bg-[#120904] border border-[#C89B63]/20 text-white outline-none focus:border-[#F4C77A]"
              />

              <select
                className="w-full h-14 px-5 rounded-xl bg-[#120904] border border-[#C89B63]/20 text-white outline-none focus:border-[#F4C77A]"
              >
                <option>Project Type</option>
                <option>2 BHK Interior</option>
                <option>3 BHK Interior</option>
                <option>4 BHK Interior</option>
                <option>Villa Interior</option>
              </select>

              <textarea
                rows={5}
                placeholder="Tell us about your project..."
                className="w-full p-5 rounded-xl bg-[#120904] border border-[#C89B63]/20 text-white outline-none focus:border-[#F4C77A]"
              />

              <button
                type="submit"
                className="w-full py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-[1.02] transition"
              >
                Send Inquiry
              </button>

            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{
              opacity: 0,
              x: 40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            {/* Phone */}
            <div className="bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6">

              <div className="w-14 h-14 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                <Phone
                  size={26}
                  className="text-[#F4C77A]"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#FFF5E1]">
                Call Us
              </h3>

              <p className="mt-2 text-[#B7A18F]">
                +91 9537272095
              </p>

            </div>

            {/* Email */}
            <div className="bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6">

              <div className="w-14 h-14 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                <Mail
                  size={26}
                  className="text-[#F4C77A]"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#FFF5E1]">
                Email Us
              </h3>

              <p className="mt-2 text-[#B7A18F]">
                info@dreamnestwood.com
              </p>

            </div>

            {/* Address */}
            <div className="bg-[#1A0D08]/80 backdrop-blur-xl border border-[#C89B63]/20 rounded-3xl p-6">

              <div className="w-14 h-14 rounded-2xl bg-[#F4C77A]/10 flex items-center justify-center">

                <MapPin
                  size={26}
                  className="text-[#F4C77A]"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#FFF5E1]">
                Visit Us
              </h3>

              <p className="mt-2 text-[#B7A18F]">
                Gujarat, India
              </p>

            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919537272095"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 transition rounded-3xl py-5 text-white font-semibold"
            >
              <MessageCircle size={22} />
              Chat on WhatsApp
            </a>

          </motion.div>

        </div>

        {/* Map Placeholder */}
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
          className="mt-12 md:mt-16"
        >
          <div className="h-[250px] md:h-[400px] rounded-[30px] border border-[#C89B63]/20 bg-[#1A0D08]/80 flex items-center justify-center">

            <p className="text-[#F4C77A] text-lg md:text-2xl font-semibold">
              Google Map Location
            </p>

          </div>
        </motion.div>

      </div>
    </section>
  );
}