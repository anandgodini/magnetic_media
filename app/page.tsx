import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { HomeOverview } from "@/components/landing/home-overview";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#f6f2e7] text-[#4a0b17] selection:bg-[#6b1022] selection:text-[#f6f2e7]">
      <div className="crackle-overlay" aria-hidden="true" />
      <Navigation />
      <HeroSection />
      <HomeOverview />
      <FooterSection />
    </main>
  );
}
