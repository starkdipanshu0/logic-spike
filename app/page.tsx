import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustAndProblem from "@/components/TrustAndProblem";
import ServicesGrid from "@/components/ServicesGrid";
import FeaturedWork from "@/components/FeaturedWork";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import ExclusiveSuite from "@/components/ExclusiveSuite";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-[#E5E5E5] selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <HeroSection />

      <TrustAndProblem />
      <ServicesGrid />
      <FeaturedWork />
      <Process />

      <ExclusiveSuite />
      <FAQ />
      <Contact />
      <Footer />

    </main>
  );
}
