import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import WhoCanApply from "@/components/WhoCanApply";
import Investors from "@/components/Investors";
import FeaturedStartups from "@/components/FeaturedStartups";
import AboutKaroStartup from "@/components/AboutKaroStartup";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

/**
 * Karo Pitch Landing Page
 * A complete, production-ready landing page for India's startup pitch platform
 * 
 * Built with:
 * - Next.js 14 (App Router)
 * - Tailwind CSS
 * - Framer Motion (animations)
 * - Lucide React (icons)
 * - Google Fonts (Syne + DM Sans)
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0F1C] overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <HowItWorks />
      <WhoCanApply />
      <Investors />
      <FeaturedStartups />
      <AboutKaroStartup />
      <FinalCTA />
      <Footer />
    </main>
  );
}
