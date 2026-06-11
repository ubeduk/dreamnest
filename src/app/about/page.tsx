import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import AboutSection from "@/sections/AboutSection";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#0f0a07] min-h-screen overflow-hidden">

        {/* Hero Banner */}
        <section className="relative pt-40 pb-24">

          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0d08] to-[#0f0a07]" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

            <span className="text-[#F4C77A] uppercase tracking-[6px]">
              About DreamNest
            </span>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mt-6">
              Crafting
              <span className="block text-[#F4C77A]">
                Luxury Spaces
              </span>
            </h1>

            <p className="max-w-3xl text-neutral-400 text-lg mt-8">
              Transforming ordinary homes into extraordinary
              living experiences through premium design,
              craftsmanship and innovation.
            </p>

          </div>

        </section>

        {/* ThreeJS About Section */}
        <AboutSection />

        {/* Company Story */}
        <section className="py-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid lg:grid-cols-2 gap-16">

              <div>
                <span className="text-[#F4C77A] uppercase tracking-[6px]">
                  Our Story
                </span>

                <h2 className="text-5xl font-bold text-white mt-5">
                  Building Dream Homes Since 2015
                </h2>
              </div>

              <div>

                <p className="text-neutral-400 leading-relaxed">
                  DreamNest Wood began with a vision of creating
                  luxurious interiors that combine beauty,
                  functionality and comfort.
                </p>

                <p className="text-neutral-400 leading-relaxed mt-6">
                  Today we have successfully completed hundreds
                  of residential and commercial projects while
                  maintaining exceptional quality standards.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* Stats */}
        <section className="py-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

              <Stat
                value="500+"
                label="Projects"
              />

              <Stat
                value="450+"
                label="Happy Clients"
              />

              <Stat
                value="10+"
                label="Years Experience"
              />

              <Stat
                value="2000+"
                label="Design Concepts"
              />

            </div>

          </div>

        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-[#120904]">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <h2 className="text-center text-5xl font-bold text-white">
              Why Choose DreamNest
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

              {[
                "Premium Materials",
                "Expert Designers",
                "Turnkey Solutions",
                "Transparent Pricing",
              ].map((item) => (
                <div
                  key={item}
                  className="p-8 rounded-3xl border border-[#F4C77A]/10 bg-black/20"
                >
                  <h3 className="text-white text-xl font-semibold">
                    {item}
                  </h3>

                  <p className="text-neutral-400 mt-4">
                    Delivering excellence in every project.
                  </p>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* Team */}
        <section className="py-24">

          <div className="max-w-7xl mx-auto px-6 lg:px-10">

            <h2 className="text-center text-5xl font-bold text-white">
              Meet Our Experts
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="rounded-3xl overflow-hidden bg-[#120904]"
                >
                  <div className="h-[350px] bg-[#1f120d]" />

                  <div className="p-6">
                    <h3 className="text-white text-xl font-semibold">
                      Designer {item}
                    </h3>

                    <p className="text-[#F4C77A] mt-2">
                      Interior Specialist
                    </p>
                  </div>
                </div>
              ))}

            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="py-24">

          <div className="max-w-5xl mx-auto px-6">

            <div className="rounded-[40px] border border-[#F4C77A]/10 bg-[#120904] p-12 text-center">

              <h2 className="text-5xl font-bold text-white">
                Ready To Design Your Dream Space?
              </h2>

              <p className="text-neutral-400 mt-6">
                Let us transform your vision into reality.
              </p>

              <button className="mt-10 px-10 py-4 rounded-full bg-[#F4C77A] text-black font-semibold">
                Get Free Consultation
              </button>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="text-center">
      <h3 className="text-5xl font-bold text-[#F4C77A]">
        {value}
      </h3>

      <p className="text-neutral-400 mt-2">
        {label}
      </p>
    </div>
  );
}