import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Features from "@/components/sections/Features";
import PlayReel from "@/components/sections/PlayReel";
import UpdatesSection from "@/components/sections/Updates";
import PlatformVault from "@/components/sections/PlatformVault";
import ToolkitSection from "@/components/sections/Toolkit";
import WhyOsmo from "@/components/sections/Why";
import PricingSection from "@/components/sections/Pricing";
import MadeWithOsmo from "@/components/sections/MadeWithOsmo";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#f7f7f7] overflow-x-hidden selection:bg-[#a1ff62] selection:text-black">
      <Navbar />
      {/* Spacer for fixed navbar */}
      <div className="pt-0">
        <Hero />
        <Features />
        <PlayReel />
        <UpdatesSection />
        <PlatformVault />
        <ToolkitSection />
        <WhyOsmo />
        <PricingSection />
        <MadeWithOsmo />
        <Footer />
      </div>
    </main>
  );
}