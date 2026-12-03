"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "3 BHK Interior",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello DreamNest Wood! I would like to book a free interior consultation.\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || "N/A"}\nProject Type: ${formData.projectType}\nDetails: ${formData.message || "Looking for turnkey interior design."}`
  );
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
            <p className="mt-2 text-sm text-gray-500">
              Share your floor plan or requirements and receive a complimentary 2D layout &amp; estimate.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#C89B63]/30 bg-[#FFFDF9] p-6 text-center">
                <CheckCircle2 size={40} className="mx-auto text-[#C89B63]" />
                <h4 className="mt-4 text-xl font-bold text-[#1A1A1A]">
                  Thank You, {formData.name}!
                </h4>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  Your consultation request for{" "}
                  <span className="font-semibold text-[#1A1A1A]">
                    {formData.projectType}
                  </span>{" "}
                  is ready. Send it directly on WhatsApp for an instant response from our design team.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={`https://wa.me/919537272095?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#1ebe5b] transition"
                  >
                    <MessageCircle size={18} />
                    Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        projectType: "3 BHK Interior",
                        message: "",
                      });
                    }}
                    className="px-6 py-3 border border-[#E7DCC8] rounded-full text-sm font-medium text-[#1A1A1A] hover:bg-[#F8F6F2] transition"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 mt-8">

                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Full Name *"
                  className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
                />

                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="Email Address"
                  className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
                />

                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="Phone / WhatsApp Number *"
                  className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
                />

                <select
                  value={formData.projectType}
                  onChange={(e) =>
                    setFormData({ ...formData, projectType: e.target.value })
                  }
                  className="w-full h-14 px-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
                >
                  <option value="2 BHK Interior">2 BHK Interior</option>
                  <option value="3 BHK Interior">3 BHK Interior</option>
                  <option value="4 BHK Interior">4 BHK Interior</option>
                  <option value="Villa Interior">Villa / Bungalow Interior</option>
                  <option value="Modular Kitchen">Modular Kitchen Only</option>
                  <option value="Commercial / Office">Commercial / Office Space</option>
                </select>

                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us about your home, city, and timeline..."
                  className="w-full p-5 rounded-xl bg-[#FAFAFA] border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63]"
                />

                <button
                  type="submit"
                  className="w-full py-4 bg-[#C89B63] text-white rounded-full font-semibold hover:scale-[1.02] transition-all duration-300 shadow-lg"
                >
                  Book Free Consultation
                </button>

              </form>
            )}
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

              <div className="mt-2 flex flex-col space-y-1 text-gray-600">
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