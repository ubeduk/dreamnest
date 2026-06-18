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
      className="relative py-20 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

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
          <p className="text-[#C89B63] uppercase tracking-[6px] md:tracking-[8px] text-xs md:text-sm">
            Contact Us
          </p>

          <h2 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-[#1A1A1A]">
            Let's Create Your
            <span className="block text-[#C89B63]">
              Dream Space
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-sm md:text-lg">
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
            className="bg-white border border-[#E7DCC8] rounded-[35px] p-6 md:p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)]"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A]">
              Book Free Consultation
            </h3>

            <form className="space-y-5 mt-8">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
              />

              <select
                className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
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
                className="w-full p-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
              />

              <button
                type="submit"
                className="w-full py-4 bg-[#C89B63] text-white rounded-full font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg"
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
            <div className="bg-white border border-[#E7DCC8] rounded-3xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

              <div className="w-14 h-14 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                <Phone
                  size={26}
                  className="text-[#C89B63]"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#1A1A1A]">
                Call Us
              </h3>

              <p className="mt-2 text-gray-600">
                +91 9537272095
              </p>

            </div>

            {/* Email */}
            <div className="bg-white border border-[#E7DCC8] rounded-3xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

              <div className="w-14 h-14 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                <Mail
                  size={26}
                  className="text-[#C89B63]"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#1A1A1A]">
                Email Us
              </h3>

              <p className="mt-2 text-gray-600">
                info@dreamnestwood.com
              </p>

            </div>

            {/* Address */}
            <div className="bg-white border border-[#E7DCC8] rounded-3xl p-6 shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

              <div className="w-14 h-14 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                <MapPin
                  size={26}
                  className="text-[#C89B63]"
                />

              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#1A1A1A]">
                Visit Us
              </h3>

              <p className="mt-2 text-gray-600">
                Gujarat, India
              </p>

            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919537272095"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5b] transition rounded-3xl py-5 text-white font-semibold shadow-lg"
            >
              <MessageCircle size={22} />
              Chat on WhatsApp
            </a>

          </motion.div>

        </div>

        {/* Google Map */}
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
          <div className="h-[250px] md:h-[450px] rounded-[35px] overflow-hidden border border-[#E7DCC8] shadow-[0_10px_40px_rgba(0,0,0,0.05)]">

            <iframe
              src="https://maps.google.com/maps?q=Bhavnagar,Gujarat&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              className="border-0"
            />

          </div>
        </motion.div>

      </div>
    </section>
  );
}