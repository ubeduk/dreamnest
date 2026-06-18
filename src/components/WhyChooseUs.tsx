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
    <section className="py-28 bg-[#0f0a07]">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center">
          <p className="text-[#F4C77A] uppercase tracking-[6px]">
            Why Choose Us
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white mt-4">
            DreamNest
            <span className="block text-[#F4C77A]">
              Advantages
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {reasons.map((item) => (
            <div
              key={item.title}
              className="p-8 rounded-[30px] border border-[#F4C77A]/10 bg-[#120904]"
            >
              <h3 className="text-[#F4C77A] text-2xl font-semibold">
                {item.title}
              </h3>

              <p className="text-neutral-400 mt-4">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}