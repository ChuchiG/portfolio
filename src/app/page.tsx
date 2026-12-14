import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BentoServices from "@/components/BentoServices";
import CaseStudies from "@/components/CaseStudies";
import BeforeAfter from "@/components/BeforeAfter";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import DiagnosticCTA from "@/components/DiagnosticCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#F8FAFC] bg-grid-subtle relative selection:bg-[#0F172A] selection:text-white">
      <Navbar />
      <HeroSection />
      <BentoServices />
      <CaseStudies />
      <BeforeAfter />
      <ProcessSection />
      <FAQSection />
      <DiagnosticCTA />
      <Footer />
    </main>
  );
}
