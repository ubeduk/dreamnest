import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/sections/ContactSection";

export default function ContactPage() {
  return (
    <main className="bg-[#F8F6F2] min-h-screen overflow-hidden">
      <Navbar />

      {/* Page Spacer */}
      <div className="h-28" />

      <ContactSection />

      <Footer showCta={false} />
    </main>
  );
}