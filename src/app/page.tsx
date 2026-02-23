import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import ServicesPreview from "@/components/sections/ServicesPreview";
import Portfolio from "@/components/sections/Portfolio";
import CTABanner from "@/components/sections/CTABanner";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <Navbar />
      <Hero />
      <About />
      <ServicesPreview />
      <Portfolio />
      <CTABanner />
      <Footer />
    </main>
  );
}
