"use client";

import dynamic from "next/dynamic";

const ServicesScene = dynamic(
  () => import("@/components/services-scene"),
  { ssr: false }
);

export default function ServicesHero() {
  return (
    <section className="relative min-h-screen">

      <div className="absolute inset-0">
        <ServicesScene />
      </div>

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-48">

        <span className="text-[#F4C77A] tracking-[8px] uppercase">
          Premium Services
        </span>

        <h1 className="text-white font-black text-7xl lg:text-9xl mt-6">
          Luxury
          <span className="block text-[#F4C77A]">
            Interiors
          </span>
        </h1>

        <p className="max-w-2xl mt-8 text-xl text-neutral-300">
          Complete turnkey interior solutions crafted
          with elegance, precision and timeless luxury.
        </p>

      </div>

    </section>
  );
}