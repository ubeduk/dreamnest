"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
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
  const [submitting, setSubmitting] = useState(false);
  const [emailMode, setEmailMode] = useState<"smtp" | "mailto_fallback" | null>(
    null
  );
  const [mailtoUrl, setMailtoUrl] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to send inquiry. Please try WhatsApp.");
      } else {
        setEmailMode(data.mode || "mailto_fallback");
        setMailtoUrl(data.mailtoUrl || "");
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. Please try WhatsApp or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello DreamNest Wood! I would like to book a free interior consultation.\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email || "N/A"}\nProject Type: ${formData.projectType}\nDetails: ${formData.message || "Looking for turnkey interior design."}`
  );

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-[#F8F6F2] overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#E7DCC8]"
        >
          <div>
            <p className="text-[#C89B63] uppercase tracking-[6px] text-xs md:text-sm font-medium">
              Studio Concierge
            </p>
            <h1 className="mt-3 font-editorial text-5xl md:text-7xl font-semibold text-[#1A1A1A] leading-tight">
              Let&apos;s Create Your{" "}
              <span className="italic font-normal text-[#C89B63]">
                Dream Space
              </span>
            </h1>
          </div>

          <p className="max-w-md text-gray-600 text-sm md:text-base leading-relaxed">
            Ready to transform your home into a luxurious masterpiece? Get in
            touch with DreamNest Wood for a complimentary 2D layout &amp;
            estimate.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 mt-14">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white border border-[#E7DCC8] rounded-[34px] p-7 md:p-10 shadow-[0_15px_50px_rgba(0,0,0,0.04)]"
          >
            <h2 className="font-editorial text-3xl md:text-4xl font-semibold text-[#1A1A1A]">
              Book Free Consultation
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Share your floor plan or requirements and receive a complimentary
              2D layout &amp; estimate.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-3xl border border-[#C89B63]/35 bg-[#FFFDF9] p-8 text-center">
                <CheckCircle2 size={44} className="mx-auto text-[#C89B63]" />
                <h3 className="mt-4 font-editorial text-3xl font-semibold text-[#1A1A1A]">
                  Thank You, {formData.name}!
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed max-w-md mx-auto">
                  {emailMode === "smtp" ? (
                    <>
                      Your consultation request for{" "}
                      <span className="font-semibold text-[#1A1A1A]">
                        {formData.projectType}
                      </span>{" "}
                      has been emailed to{" "}
                      <span className="font-semibold text-[#1A1A1A]">
                        info@dreamnestwood.com
                      </span>
                      . You can also message us on WhatsApp for an immediate reply.
                    </>
                  ) : (
                    <>
                      Your consultation request for{" "}
                      <span className="font-semibold text-[#1A1A1A]">
                        {formData.projectType}
                      </span>{" "}
                      is ready. Send it via Email or WhatsApp to connect with our
                      design team immediately.
                    </>
                  )}
                </p>
                <div className="mt-6 flex flex-wrap gap-3 justify-center">
                  <a
                    href={`https://wa.me/919537272095?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-full text-sm font-semibold hover:bg-[#1ebe5b] transition"
                  >
                    <MessageCircle size={17} />
                    WhatsApp (+91 9537272095)
                  </a>
                  <a
                    href={`https://wa.me/919979909315?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366]/10 border border-[#25D366]/40 text-[#1A1A1A] rounded-full text-sm font-semibold hover:bg-[#25D366]/20 transition"
                  >
                    <MessageCircle size={17} className="text-[#25D366]" />
                    WhatsApp (+91 9979909315)
                  </a>
                  {mailtoUrl && (
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1A1A1A] text-white rounded-full text-sm font-semibold hover:bg-[#C89B63] transition"
                    >
                      <Mail size={16} />
                      Send via Email
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setEmailMode(null);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        projectType: "3 BHK Interior",
                        message: "",
                      });
                    }}
                    className="px-5 py-3 border border-[#E7DCC8] rounded-full text-sm font-medium text-[#1A1A1A] hover:bg-[#F8F6F2] transition"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 mt-8">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Full Name *"
                    className="w-full h-14 px-5 rounded-2xl bg-[#F8F6F2]/60 border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63] focus:bg-white transition"
                  />

                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Phone / WhatsApp Number *"
                    className="w-full h-14 px-5 rounded-2xl bg-[#F8F6F2]/60 border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63] focus:bg-white transition"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Email Address"
                    className="w-full h-14 px-5 rounded-2xl bg-[#F8F6F2]/60 border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63] focus:bg-white transition"
                  />

                  <select
                    value={formData.projectType}
                    onChange={(e) =>
                      setFormData({ ...formData, projectType: e.target.value })
                    }
                    className="w-full h-14 px-5 rounded-2xl bg-[#F8F6F2]/60 border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63] focus:bg-white transition"
                  >
                    <option value="2 BHK Interior">2 BHK Interior</option>
                    <option value="3 BHK Interior">3 BHK Interior</option>
                    <option value="4 BHK Interior">4 BHK Interior</option>
                    <option value="Villa Interior">
                      Villa / Bungalow Interior
                    </option>
                    <option value="Modular Kitchen">Modular Kitchen Only</option>
                    <option value="Commercial / Office">
                      Commercial / Office Space
                    </option>
                  </select>
                </div>

                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell us about your home, city, and timeline..."
                  className="w-full p-5 rounded-2xl bg-[#F8F6F2]/60 border border-[#E7DCC8] text-[#1A1A1A] outline-none focus:border-[#C89B63] focus:bg-white transition"
                />

                {errorMsg && (
                  <p className="text-sm text-red-600 font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-[#1A1A1A] hover:bg-[#C89B63] text-white rounded-full font-semibold transition-colors duration-300 shadow-lg inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? "Sending Inquiry..." : "Book Free Consultation"}
                  <ArrowUpRight size={18} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Concierge Directory */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between gap-5"
          >
            <div className="bg-white border border-[#E7DCC8] rounded-[34px] p-7 md:p-9 shadow-[0_15px_50px_rgba(0,0,0,0.04)] divide-y divide-[#E7DCC8]">
              {/* Phone */}
              <div className="pb-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F8F6F2] border border-[#E7DCC8] flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-[#C89B63]" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[3px] text-[#C89B63] font-semibold">
                    Call Us
                  </h3>
                  <div className="mt-2 flex flex-col space-y-1 text-[#1A1A1A] font-medium">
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
              </div>

              {/* Email */}
              <div className="py-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F8F6F2] border border-[#E7DCC8] flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-[#C89B63]" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[3px] text-[#C89B63] font-semibold">
                    Email Us
                  </h3>
                  <a
                    href="mailto:info@dreamnestwood.com"
                    className="mt-2 block text-[#1A1A1A] font-medium hover:text-[#C89B63] transition"
                  >
                    info@dreamnestwood.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="pt-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#F8F6F2] border border-[#E7DCC8] flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-[#C89B63]" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[3px] text-[#C89B63] font-semibold">
                    Visit Us
                  </h3>
                  <p className="mt-2 text-[#1A1A1A] font-medium">
                    Bhavnagar &amp; Across Gujarat, India
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct */}
            <a
              href="https://wa.me/919537272095"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5b] transition rounded-full py-5 text-white font-semibold shadow-lg"
            >
              <MessageCircle size={22} />
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14"
        >
          <div className="h-[260px] md:h-[420px] rounded-[34px] overflow-hidden border border-[#E7DCC8] shadow-[0_15px_50px_rgba(0,0,0,0.04)]">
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
