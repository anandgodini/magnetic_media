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
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#FFF4D2] text-[#5B1A03] selection:bg-[#EE7022] selection:text-[#5B1A03]">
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
