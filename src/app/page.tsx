import Navbar from "../components/navbar";
import Hero from "../components/hero";
import HomeExperienceBento from "../components/HomeExperienceBento";
import BeforeAfterSection from "../sections/BeforeAfterSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <Hero />

      {/* Curated Studio Bento (Links to About, Services, Process, Portfolio, Testimonials) */}
      <HomeExperienceBento />

      {/* Exclusive Before & After Transformations */}
      <BeforeAfterSection />

      {/* Footer with Single Consultation CTA */}
      <Footer showCta={true} />
    </main>
  );
}
