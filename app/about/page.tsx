import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { PageHeader } from "@/components/landing/page-header";
import { WhoWeAreSection } from "@/components/landing/who-we-are-section";
import { WhyUsSection } from "@/components/landing/why-us-section";
import { FounderSection } from "@/components/landing/founder-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: "About & Founder — Magnetic Media Group",
  description:
    "Who we are, why brands partner with Magnetic Media Group, and the founder story of Madhumitha Mahadeva.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#f6f2e7] text-[#4a0b17] selection:bg-[#6b1022] selection:text-[#f6f2e7]">
      <div className="crackle-overlay" aria-hidden="true" />
      <Navigation />
      <PageHeader
        code="ABOUT MAGNETIC MEDIA GROUP"
        title="More Than Advertising."
        italicTitle="Your Brand Partner."
        subtitle="We bring outdoor, print, digital, branding, websites and events together under one integrated roof."
      />
      <WhoWeAreSection />
      <WhyUsSection />
      <FounderSection />
      <FooterSection />
    </main>
  );
}
