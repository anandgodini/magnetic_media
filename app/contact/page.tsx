import type { Metadata } from "next";
import { Navigation } from "@/components/landing/navigation";
import { PageHeader } from "@/components/landing/page-header";
import { ContactSection } from "@/components/landing/contact-section";
import { FooterSection } from "@/components/landing/footer-section";

export const metadata: Metadata = {
  title: "Contact — Magnetic Media Group",
  description:
    "Discuss your advertising, branding, website, or corporate event requirement with our Bengaluru team.",
};

export default function ContactPage() {
  return (
    <main className="relative min-h-[100dvh] overflow-x-hidden bg-[#f6f2e7] text-[#4a0b17] selection:bg-[#6b1022] selection:text-[#f6f2e7]">
      <div className="crackle-overlay" aria-hidden="true" />
      <Navigation />
      <PageHeader
        code="LET'S TALK BUSINESS"
        title="Start Your Next"
        italicTitle="Brand Move."
        subtitle="Have a campaign to launch, a project to brand, or an event to bring to life? Connect directly with our Bengaluru headquarters."
      />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
