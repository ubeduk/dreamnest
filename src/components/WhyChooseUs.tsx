"use client";

const reasons = [
  {
    title: "Premium Quality",
    description:
      "Only the finest materials and finishes are used.",
  },
  {
    title: "Expert Team",
    description:
      "Experienced designers and project managers.",
  },
  {
    title: "Transparent Pricing",
    description:
      "No hidden costs and complete budget clarity.",
  },
  {
    title: "Timely Delivery",
    description:
      "Projects completed on schedule with precision.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-28 lg:py-32 bg-[#F8F6F2] overflow-hidden">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center">

          <p className="text-[#C89B63] uppercase tracking-[6px] font-medium">
            Why Choose Us
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-[#1A1A1A] mt-4">
            DreamNest
            <span className="block text-[#C89B63]">
              Advantages
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg leading-relaxed">
            Experience luxury interiors backed by expert craftsmanship,
            transparent processes, and exceptional customer service.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {reasons.map((item, index) => (
            <div
              key={item.title}
              className="group bg-white border border-[#E7DCC8] rounded-[30px] p-8 shadow-sm hover:shadow-[0_20px_60px_rgba(201,155,99,0.15)] transition-all duration-500 hover:-translate-y-2"
            >
              {/* Number */}
              <div className="w-14 h-14 rounded-2xl bg-[#C89B63]/10 flex items-center justify-center">

                <span className="text-[#C89B63] font-bold text-lg">
                  {String(index + 1).padStart(2, "0")}
                </span>

              </div>

              <h3 className="text-[#1A1A1A] text-2xl font-semibold mt-6">
                {item.title}
              </h3>

              <div className="w-12 h-[2px] bg-[#C89B63] mt-4 group-hover:w-20 transition-all duration-500" />

              <p className="text-gray-600 mt-5 leading-relaxed">
                {item.description}
              </p>

            </div>
          ))}

        </div>

        {/* Bottom CTA */}
        {/* <div className="mt-20">

          <div className="rounded-[35px] bg-gradient-to-r from-[#C89B63] to-[#D9B07A] p-10 md:p-14 text-center shadow-[0_20px_80px_rgba(201,155,99,0.25)]">

            <h3 className="text-3xl md:text-5xl font-bold text-white">
              Let's Design Your
              <span className="block">
                Dream Home Together
              </span>
            </h3>

            <p className="max-w-2xl mx-auto mt-5 text-white/90 text-lg">
              From concept to completion, DreamNest Wood delivers
              premium interiors tailored to your lifestyle.
            </p>

            <button className="mt-8 px-8 py-4 bg-white text-[#C89B63] rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg">
              Book Free Consultation
            </button>

          </div>

        </div> */}

      </div>

    </section>
  );
}