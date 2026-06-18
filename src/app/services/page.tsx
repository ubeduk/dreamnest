import Navbar from "../../components/navbar";
import Footer from "@/components/Footer";
import ServicesHero from "../../components/services-scene";
import ServicesShowcase from "../../components/ServicesShowcase";
import ProcessTimeline from "../../components/ProcessTimeline";
import WhyChooseUs from "../../components/WhyChooseUs";
import ServicesCTA from "../../components/ServicesCTA";

export default function ServicesPage() { 
  return (
    <>
      <Navbar />

      <main className="bg-[#0f0a07] min-h-screen">

        <ServicesHero />

        <ServicesShowcase />

        <ProcessTimeline />

        <WhyChooseUs />

        <ServicesCTA />

      </main>

      <Footer />
    </>
  );
}