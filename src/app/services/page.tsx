import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import ServicesShowcase from "../../components/ServicesShowcase";
import ProcessTimeline from "../../components/ProcessTimeline";
import WhyChooseUs from "../../components/WhyChooseUs";

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
        {/* Hero */}
        <section className="relative pt-40 pb-20 overflow-hidden">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#C89B63]/10 blur-[180px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
            <p className="text-[#C89B63] uppercase tracking-[8px] text-sm font-medium">
              Turnkey Solutions
            </p>

            <h1 className="font-black leading-[0.9] mt-6">
              <span className="block text-[#1A1A1A] text-6xl md:text-8xl lg:text-9xl">
                Interior
              </span>
              <span className="block text-[#C89B63] text-6xl md:text-8xl lg:text-9xl">
                Services
              </span>
            </h1>

            <p className="max-w-3xl mt-8 text-gray-600 text-lg leading-relaxed">
              From Vastu-aligned 2D layouts and photorealistic 3D renders to
              factory-finished modular kitchens, custom woodwork, POP ceilings,
              and complete turnkey execution.
            </p>
          </div>
        </section>

        <ServicesShowcase />

        <ProcessTimeline />

        <WhyChooseUs />
      </main>

      <Footer />
    </>
  );
}
