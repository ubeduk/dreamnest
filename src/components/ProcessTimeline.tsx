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
            Working Process
          </p>

          <h2 className="text-5xl md:text-7xl font-bold text-[#1A1A1A] mt-4">
            How We
            <span className="block text-[#C89B63]">
              Work
            </span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 text-lg leading-relaxed">
            A seamless process designed to transform your ideas
            into beautifully crafted luxury interiors.
          </p>

        </div>

        {/* Desktop Timeline */}
        <div className="hidden lg:block mt-24">

          <div className="relative">

            {/* Line */}
            <div className="absolute top-10 left-0 w-full h-[2px] bg-[#E7DCC8]" />

            <div className="grid grid-cols-5 gap-8">

              {steps.map((step, index) => (
                <div
                  key={step}
                  className="relative text-center"
                >
                  <div className="relative z-10 w-20 h-20 mx-auto rounded-full bg-[#C89B63] text-white flex items-center justify-center text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>

                  <h3 className="text-[#1A1A1A] mt-8 text-xl font-semibold">
                    {step}
                  </h3>

                  <p className="text-gray-600 mt-3 text-sm">
                    Premium planning and execution for
                    luxury interior experiences.
                  </p>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Mobile Timeline */}
        <div className="lg:hidden mt-16">

          <div className="relative">

            <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-[#E7DCC8]" />

            <div className="space-y-8">

              {steps.map((step, index) => (
                <div
                  key={step}
                  className="relative flex gap-6"
                >
                  <div className="relative z-10 w-16 h-16 rounded-full bg-[#C89B63] text-white flex items-center justify-center text-xl font-bold shadow-lg shrink-0">
                    {index + 1}
                  </div>

                  <div className="bg-white border border-[#E7DCC8] rounded-3xl p-6 shadow-sm flex-1">

                    <h3 className="text-[#1A1A1A] text-xl font-semibold">
                      {step}
                    </h3>

                    <p className="text-gray-600 mt-3">
                      Premium planning and execution for
                      luxury interior experiences.
                    </p>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* CTA */}
        {/* <div className="mt-24">

          <div className="rounded-[35px] bg-gradient-to-r from-[#C89B63] to-[#D9B07A] p-10 md:p-14 text-center shadow-[0_20px_80px_rgba(201,155,99,0.25)]">

            <h3 className="text-3xl md:text-5xl font-bold text-white">
              Start Your Journey
              <span className="block">
                With DreamNest Wood
              </span>
            </h3>

            <p className="max-w-2xl mx-auto mt-5 text-white/90 text-lg">
              From consultation to handover, we ensure every
              detail is executed with luxury and perfection.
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