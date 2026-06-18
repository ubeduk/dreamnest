import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import ProcessSection from "@/sections/ProcessSection";

export default function ProcessPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#0f0a07] min-h-screen overflow-hidden">

        {/* Hero Section */}
        <section className="relative pt-40 pb-24 overflow-hidden">

          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#F4C77A]/5 blur-[180px]" />

            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F4C77A]/5 blur-[180px]" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

            <p className="text-[#F4C77A] uppercase tracking-[8px] text-sm">
              Our Workflow
            </p>

            <h1 className="text-white font-black leading-[0.9] mt-6">
              <span className="block text-6xl md:text-8xl lg:text-9xl">
                Design
              </span>

              <span className="block text-[#F4C77A] text-6xl md:text-8xl lg:text-9xl">
                Process
              </span>
            </h1>

            <p className="max-w-3xl mt-8 text-neutral-400 text-lg md:text-xl leading-relaxed">
              From consultation to final handover, our streamlined
              process ensures every DreamNest project is delivered
              with premium quality, transparency and exceptional
              craftsmanship.
            </p>

          </div>

        </section>

        {/* Process Timeline Section */}
        <ProcessSection />

        {/* Additional Section */}
        <section className="py-24 bg-[#120904]">

          <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-10">

            <div className="grid lg:grid-cols-2 gap-12 items-center">

              <div>
                <p className="text-[#F4C77A] uppercase tracking-[6px]">
                  Why Our Process Works
                </p>

                <h2 className="text-4xl md:text-6xl font-bold text-white mt-5">
                  Luxury Design
                  <span className="block text-[#F4C77A]">
                    Simplified
                  </span>
                </h2>

                <p className="text-neutral-400 mt-6 leading-relaxed">
                  Every stage is carefully planned and executed by
                  our experienced designers and project managers.
                  We focus on clear communication, quality control
                  and timely delivery.
                </p>

                <p className="text-neutral-400 mt-5 leading-relaxed">
                  Our approach ensures a stress-free experience while
                  delivering interiors that exceed expectations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-5">

                <div className="bg-[#1A0D08] border border-[#F4C77A]/10 rounded-[30px] p-6">
                  <h3 className="text-[#F4C77A] text-4xl font-bold">
                    500+
                  </h3>

                  <p className="text-neutral-400 mt-2">
                    Projects Delivered
                  </p>
                </div>

                <div className="bg-[#1A0D08] border border-[#F4C77A]/10 rounded-[30px] p-6">
                  <h3 className="text-[#F4C77A] text-4xl font-bold">
                    450+
                  </h3>

                  <p className="text-neutral-400 mt-2">
                    Happy Clients
                  </p>
                </div>

                <div className="bg-[#1A0D08] border border-[#F4C77A]/10 rounded-[30px] p-6">
                  <h3 className="text-[#F4C77A] text-4xl font-bold">
                    10+
                  </h3>

                  <p className="text-neutral-400 mt-2">
                    Years Experience
                  </p>
                </div>

                <div className="bg-[#1A0D08] border border-[#F4C77A]/10 rounded-[30px] p-6">
                  <h3 className="text-[#F4C77A] text-4xl font-bold">
                    100%
                  </h3>

                  <p className="text-neutral-400 mt-2">
                    Quality Commitment
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* CTA Section */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-5">

            <div className="bg-[#120904] border border-[#F4C77A]/10 rounded-[40px] p-10 md:p-16 text-center">

              <p className="text-[#F4C77A] uppercase tracking-[6px]">
                Start Your Journey
              </p>

              <h2 className="text-4xl md:text-6xl font-bold text-white mt-6">
                Ready To Build
                <span className="block text-[#F4C77A]">
                  Your Dream Home?
                </span>
              </h2>

              <p className="text-neutral-400 mt-6 max-w-2xl mx-auto">
                Let's discuss your vision and create a luxury
                interior space tailored to your lifestyle.
              </p>

              <button className="mt-10 px-10 py-4 bg-[#F4C77A] text-black rounded-full font-semibold hover:scale-105 transition">
                Free Consultation
              </button>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}