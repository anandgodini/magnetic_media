import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { PageHeader } from "@/components/landing/page-header";
import { IndustriesSection } from "@/components/landing/industries-section";
import { ReachSection } from "@/components/landing/reach-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: "Industries & Reach — Magnetic Media Group",
  description:
    "Real estate, education, automobiles, jewellery, retail, corporate sectors, and our Bengaluru-to-global media network.",
};

export default function IndustriesPage() {
  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#f6f2e7] text-[#4a0b17] selection:bg-[#6b1022] selection:text-[#f6f2e7]">
      <div className="crackle-overlay" aria-hidden="true" />
      <Navigation />
      <PageHeader
        code="SECTORS & FOOTPRINT"
        title="Different Industries."
        italicTitle="Wider Reach."
        subtitle="Sector-tailored communication strategies across Bengaluru, Karnataka, Pan-India, and international markets."
      />
      <IndustriesSection />
      <ReachSection />
      <FooterSection />
    </main>
  );
}
