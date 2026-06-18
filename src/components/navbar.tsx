"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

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
              y: -60,
              opacity: 0,
            }}
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="bg-white/90 backdrop-blur-2xl border border-[#E7DCC8] rounded-full px-6 lg:px-8 py-3 flex items-center justify-between shadow-[0_20px_60px_rgba(201,168,76,0.12)]"
          >

            {/* Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0"
            >
              <motion.div
                whileHover={{
                  scale: 1.04,
                }}
                className="relative w-[160px] md:w-[190px] lg:w-[220px] h-[55px] md:h-[65px]"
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
                  className={`relative group text-[15px] font-medium transition-all duration-300 ${
                    pathname === item.href
                      ? "text-[#C89B63]"
                      : "text-[#1A1A1A] hover:text-[#C89B63]"
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-[#C89B63] transition-all duration-300 ${
                      pathname === item.href
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}

            </nav>

            {/* CTA */}
            <div className="hidden lg:flex items-center">

              <Link href="/contact">
                <motion.button
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className="px-8 py-3 rounded-full bg-[#C89B63] text-white font-semibold shadow-[0_10px_30px_rgba(201,168,76,0.30)] hover:bg-[#B9924A] transition"
                >
                  Free Consultation
                </motion.button>
              </Link>

            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-[#1A1A1A]"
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

      {/* Mobile Menu */}
      <AnimatePresence>

        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              initial={{
                x: 320,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: 320,
              }}
              transition={{
                duration: 0.3,
              }}
              className="fixed top-0 right-0 h-full w-[300px] bg-[#FFFDF9] border-l border-[#E7DCC8] z-50"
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

                {/* Mobile Nav */}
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
                          ? "text-[#C89B63]"
                          : "text-[#1A1A1A] hover:text-[#C89B63]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}

                </nav>

                {/* CTA */}
                <Link
                  href="/contact"
                  onClick={() =>
                    setIsOpen(false)
                  }
                >
                  <button className="w-full mt-10 py-4 rounded-full bg-[#C89B63] text-white font-semibold">
                    Free Consultation
                  </button>
                </Link>

              </div>
            </motion.div>
          </>
        )}

      </AnimatePresence>
    </>
  );
}