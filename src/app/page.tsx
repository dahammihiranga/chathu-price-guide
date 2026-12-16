
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Packages from "@/components/Packages";
import SpecialServices from "@/components/SpecialServices";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import PlanningProcess from "@/components/PlanningProcess";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import PageEntrance from "@/components/PageEntrance";
import ScrollProgress from "@/components/ScrollProgress";
import PriceGuideAccessGuard from "@/components/PriceGuideAccessGuard";

export default function Home() {
  return (
    <>
      <PriceGuideAccessGuard />
      <PageEntrance />

      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[110] -translate-y-40 bg-[#f8f3f0] px-5 py-3 text-sm text-[#2f2927] focus:translate-y-0"
      >
        Skip to main content
      </a>

      <Navbar />

      <ScrollProgress />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Welcome />
        <Packages />
        <SpecialServices />
        <Gallery />
        <Testimonials />
        <PlanningProcess />
        <FAQ />
        <Contact />
      </main>

      <Footer />

      <FloatingWhatsApp />
    </>
  );
}
