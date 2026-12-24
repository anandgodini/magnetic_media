import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { PageHeader } from "@/components/landing/page-header";
import { ServicesSection } from "@/components/landing/services-section";
import { ApproachSection } from "@/components/landing/approach-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: "Services & Approach — Magnetic Media Group",
  description:
    "Explore our six integrated media divisions: OOH & DOOH, Print, Digital Marketing, Websites, Site Branding, and Corporate Events.",
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#f6f2e7] text-[#4a0b17] selection:bg-[#6b1022] selection:text-[#f6f2e7]">
      <div className="crackle-overlay" aria-hidden="true" />
      <Navigation />
      <PageHeader
        code="CAPABILITIES & METHODOLOGY"
        title="Every Medium."
        italicTitle="One Roof."
        subtitle="Explore our six media divisions and structured five-step methodology from discovery to live execution."
      />
      <ServicesSection />
      <ApproachSection />
      <FooterSection />
    </main>
  );
}
