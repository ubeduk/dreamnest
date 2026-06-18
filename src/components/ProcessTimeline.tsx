"use client";

const steps = [
  "Consultation",
  "Planning",
  "Design",
  "Execution",
  "Handover",
];

export default function ProcessTimeline() {
  return (
    <section className="py-28 bg-[#120904]">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="text-center">
          <p className="text-[#F4C77A] uppercase tracking-[6px]">
            Working Process
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-white mt-4">
            How We
            <span className="block text-[#F4C77A]">
              Work
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-8 mt-20">

          {steps.map((step, index) => (
            <div
              key={step}
              className="text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#F4C77A] text-black flex items-center justify-center mx-auto text-2xl font-bold">
                {index + 1}
              </div>

              <h3 className="text-white mt-6 text-xl font-semibold">
                {step}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}