"use client";

import { motion } from "framer-motion";

export default function ContactHero() {
  return (
    <section className="relative pt-10 pb-20">

      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-center"
        >
          <p className="uppercase tracking-[8px] text-[#C89B63] text-sm">
            Contact DreamNest
          </p>

          <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-black text-[#1A1A1A] leading-none">
            Let's Create
            <span className="block text-[#C89B63]">
              Something Beautiful
            </span>
          </h1>

          <p className="max-w-3xl mx-auto mt-8 text-gray-600 text-lg leading-relaxed">
            Every dream home begins with a conversation.
            Share your vision and let our experts transform
            it into reality.
          </p>
        </motion.div>

      </div>

    </section>
  );
}