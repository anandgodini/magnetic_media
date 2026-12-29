import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { PageHeader } from "@/components/landing/page-header";
import { WorkSection } from "@/components/landing/work-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: "Our Work & Gallery — Magnetic Media Group",
  description:
    "Campaign capabilities and live event photography across Gadag Habba, Mysore Summit, Manufacturer Forum, and Karnataka Spell Bee.",
};

export default function WorkPage() {
  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#FFF4D2] text-[#5B1A03] selection:bg-[#EE7022] selection:text-[#5B1A03]">
      <div className="crackle-overlay" aria-hidden="true" />
      <Navigation />
      <PageHeader
        code="PORTFOLIO & EXECUTION GALLERY"
        title="Ideas Standing In"
        italicTitle="The Real World."
        subtitle="Explore our portfolio capabilities alongside live event photography from stages, forums, and summits across Karnataka."
      />
      <WorkSection />
      <FooterSection />
    </main>
  );
}
