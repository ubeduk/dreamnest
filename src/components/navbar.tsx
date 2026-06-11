"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Services",
      href: "/services",
    },
    {
      label: "Process",
      href: "/process",
    },
    {
      label: "Portfolio",
      href: "/portfolio",
    },
   
    {
      label: "Testimonials",
      href: "/testimonials",
    },
   
  ];

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-4 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

          <motion.div
            initial={{
              y: -80,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="backdrop-blur-2xl bg-black/30 border border-[#F4C77A]/10 rounded-full px-6 lg:px-8 py-3 flex items-center justify-between shadow-[0_10px_50px_rgba(244,199,122,0.08)]"
          >

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0"
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                }}
                className="relative w-[160px] md:w-[180px] lg:w-[220px] h-[55px] md:h-[65px]"
              >
                <Image
                  src="/images/dreamnest-logo.png"
                  alt="DreamNest Wood"
                  fill
                  priority
                  className="object-contain object-left"
                />
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex flex-1 justify-center items-center gap-10">

              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative group transition-all duration-300 ${
                    pathname === item.href
                      ? "text-[#F4C77A]"
                      : "text-white hover:text-[#F4C77A]"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-[#F4C77A] transition-all duration-300 ${
                      pathname === item.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}

            </nav>

            {/* CTA */}
            <div className="hidden lg:flex">

              <Link href="/contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="px-8 py-3 bg-[#F4C77A] text-black rounded-full font-semibold shadow-[0_0_25px_rgba(244,199,122,0.35)]"
                >
                  Free Consultation
                </motion.button>
              </Link>

            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() =>
                setIsOpen(!isOpen)
              }
              className="lg:hidden text-white"
            >
              {isOpen ? (
                <X size={28} />
              ) : (
                <Menu size={28} />
              )}
            </button>

          </motion.div>

        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
          onClick={() => setIsOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[300px] bg-[#120904] border-l border-[#F4C77A]/20 transition-transform duration-300 ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }`}
        >
          <div className="p-6">

            {/* Mobile Logo */}
            <div className="relative w-[180px] h-[70px] mb-10">
              <Image
                src="/images/dreamnest-logo.png"
                alt="DreamNest Wood"
                fill
                className="object-contain object-left"
              />
            </div>

            {/* Mobile Links */}
            <nav className="flex flex-col gap-6">

              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() =>
                    setIsOpen(false)
                  }
                  className={`text-lg transition ${
                    pathname === item.href
                      ? "text-[#F4C77A]"
                      : "text-white hover:text-[#F4C77A]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}

            </nav>

            {/* Mobile CTA */}
            <Link
              href="/contact"
              onClick={() =>
                setIsOpen(false)
              }
            >
              <button className="w-full mt-10 py-4 bg-[#F4C77A] text-black rounded-full font-semibold">
                Free Consultation
              </button>
            </Link>

          </div>
        </div>
      </div>
    </>
  );
}