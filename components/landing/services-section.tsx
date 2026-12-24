"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface ServiceDivision {
  code: string;
  title: string;
  shortTitle: string;
  headline: string;
  intro: string;
  closing: string;
  services: string[];
  highlight?: string;
}

const DIVISIONS: ServiceDivision[] = [
  {
    code: "A",
    title: "OUTDOOR ADVERTISING | OOH & DOOH",
    shortTitle: "OOH & DOOH",
    headline: "Make your brand part of the city's landscape.",
    intro:
      "Outdoor advertising is more than putting up a billboard. It is about understanding movement, audience behaviour, visibility and location intelligence. We help brands identify the right spaces, locations and formats to maximise their outdoor presence.",
    closing:
      "From a single high-impact billboard to a multi-city outdoor campaign, we make your brand visible where it matters.",
    services: [
      "Premium Billboards & Hoardings",
      "Digital Out-of-Home (DOOH) Advertising",
      "LED Screen Advertising",
      "Highway & Roadside Branding",
      "Airport & Transit Media",
      "BMTC Bus Branding",
      "Metro Branding",
      "Bus Shelter Advertising",
      "Pole & Street Furniture Branding",
      "PFT & Large-Format Outdoor Media",
      "Direction Boards & Wayfinding",
      "No-Parking & Public Utility Boards",
      "Campaign Planning, Printing & Installation",
    ],
  },
  {
    code: "B",
    title: "PRINT & NEWSPAPER ADVERTISING",
    shortTitle: "PRINT MEDIA",
    headline: "Take your brand directly into people's homes.",
    intro:
      "Print media continues to be a powerful communication channel when planned strategically. We help brands connect with their audiences through targeted newspaper advertising and distribution-led campaigns.",
    closing:
      "Whether you are announcing a new property launch, promoting admissions, introducing a new product or creating awareness for a local business, we plan print campaigns around your target audience.",
    services: [
      "Newspaper Inserts & Pamphlet Distribution",
      "Newspaper Display Advertisements",
      "A4, A5 and Custom-Size Inserts",
      "Residential Community Distribution",
      "Targeted Locality-Based Campaigns",
      "Printing & Production",
      "Distribution Planning & Execution",
    ],
  },
  {
    code: "C",
    title: "DIGITAL MARKETING & BRAND GROWTH",
    shortTitle: "DIGITAL GROWTH",
    headline: "Visibility gets attention. Strategy creates opportunities.",
    intro:
      "We help businesses build their digital presence, reach relevant audiences and generate meaningful customer enquiries. Our approach combines creative communication with audience targeting and campaign optimisation.",
    closing:
      "The objective is not simply to generate impressions. It is to help brands move closer to their business goals.",
    services: [
      "Google Ads",
      "Meta Ads – Facebook & Instagram",
      "Social Media Management",
      "Performance Marketing",
      "Lead Generation Campaigns",
      "Search Engine Optimisation (SEO)",
      "Website SEO Audits",
      "Content Strategy",
      "Creative Design & Campaign Creatives",
      "Reels & Video Editing",
      "Email Marketing",
      "WhatsApp Business API & Automation",
      "Bulk Messaging & Customer Engagement",
    ],
  },
  {
    code: "D",
    title: "WEBSITE DEVELOPMENT & DIGITAL PRESENCE",
    shortTitle: "WEB PLATFORMS",
    headline: "Your website is your brand's digital first impression. Make it count.",
    intro:
      "We create modern, responsive and strategically structured websites that communicate your brand identity and turn visitors into potential customers.",
    closing:
      "From understanding your business to designing the website experience, we create digital platforms that reflect your brand's credibility and ambition.",
    services: [
      "Corporate Website Development",
      "Real Estate Project Websites",
      "Business & Institutional Websites",
      "Landing Page Development",
      "Website Redesign",
      "Website Auditing",
      "SEO-Friendly Website Structure",
      "Enquiry & Lead Capture Forms",
      "WhatsApp Integration",
      "Website Maintenance & Support",
    ],
  },
  {
    code: "E",
    title: "SITE BRANDING & ON-GROUND BRANDING",
    shortTitle: "SITE BRANDING",
    headline: "Turn every physical touchpoint into a brand opportunity.",
    intro:
      "For businesses, especially real estate developers, the customer experience begins long before they enter the sales office. We create complete on-ground branding solutions that strengthen brand visibility across project locations, sales offices, access roads and surrounding areas.",
    closing:
      "From the approach road to the project entrance, we help create a consistent brand identity across every physical touchpoint.",
    highlight: "SPECIALIST REAL ESTATE & PROJECT EXECUTION",
    services: [
      "Project Site Branding",
      "Entrance & Gate Branding",
      "Directional & Wayfinding Signage",
      "3D Direction Boards",
      "Wooden Branding Boards",
      "Hoardings & Project Displays",
      "Site Office Branding",
      "Compound Wall Branding",
      "Sales Office Branding",
      "Promotional Displays",
      "Printing, Fabrication & Installation",
    ],
  },
  {
    code: "F",
    title: "CORPORATE EVENTS & BRAND EXPERIENCES",
    shortTitle: "CORPORATE EVENTS",
    headline: "Don't just announce a brand. Create an experience around it.",
    intro:
      "At Magnetic Media Group, we believe events are powerful opportunities for brands to connect with people. We conceptualise, plan and execute corporate events that bring brands, businesses and audiences together.",
    closing:
      "From concept and production to branding and execution, we coordinate the elements that bring an event to life. We don't just create events. We create moments that make brands magnetic.",
    highlight: "DEDICATED EVENTS & PRODUCTION DIVISION",
    services: [
      "Corporate Events",
      "Product Launches",
      "Automobile Launches",
      "Real Estate Project Launches",
      "Award Ceremonies",
      "Conferences & Corporate Meets",
      "Brand Activations",
      "Stage Design & Production",
      "LED Screen & Display Solutions",
      "Audio-Visual Production",
      "Multi-Camera Production",
      "Event Branding & Fabrication",
      "Complete Event Management",
    ],
  },
];

export function ServicesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [vis, setVis] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.05 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const active = DIVISIONS[activeIdx];

  return (
    <section
      id="services"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#e8dfce] crackle-surface scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Asymmetric Editorial Header */}
        <div
          className={`grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-14 border-b border-[#c5b9a5] transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
              02 / What We Do
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#4a0b17]">
              Every medium. Every moment.{" "}
              <span className="font-display-italic text-[#6b1022]">
                One magnetic approach.
              </span>
            </h2>
          </div>
          <p className="text-base text-[#5a4245] leading-[1.6] max-w-[72ch]">
            We bring advertising, branding, digital and events together to
            deliver a unified brand experience — without coordinating multiple
            agencies. Select any division to inspect its full capabilities.
          </p>
        </div>

        {/* Asymmetric 12-Column Zig-Zag Grid (Varied Card Sizes, 0px Sharp Corners) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-14">
          {DIVISIONS.map((div, idx) => {
            const isSelected = activeIdx === idx;
            const isCrimson = idx % 2 === 0;
            const spanClass =
              idx === 0 || idx === 3 || idx === 4
                ? "md:col-span-7"
                : "md:col-span-5";

            return (
              <button
                key={div.code}
                type="button"
                onClick={() => setActiveIdx(idx)}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className={`${spanClass} text-left wabi-card p-8 flex flex-col justify-between min-h-[260px] transition-all duration-[420ms] ease-out group cursor-pointer ${
                  isCrimson
                    ? "bg-[#6b1022] text-[#f6f2e7] border-[#3f0916]"
                    : "bg-[#ffffff] text-[#4a0b17] border-[#dfd6c5]"
                } ${
                  isSelected
                    ? "ring-2 ring-[#d4af37] ring-offset-2 ring-offset-[#e8dfce]"
                    : "hover:-translate-y-0.5"
                } ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
              >
                <div className="flex justify-between items-start w-full mb-6">
                  <span
                    className={`font-mono text-xs px-3 py-1 border ${
                      isCrimson
                        ? "border-[#d4af37]/60 text-[#d4af37]"
                        : "border-[#dfd6c5] text-[#6b1022] bg-[#f6f2e7]"
                    }`}
                  >
                    DIVISION {div.code}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isCrimson ? "text-[#e8dfce]/80" : "text-[#7a6265]"
                    }`}
                  >
                    {String(div.services.length).padStart(2, "0")} SERVICES
                  </span>
                </div>

                <div>
                  <div
                    className={`font-mono text-[10px] tracking-[0.2em] uppercase mb-2 ${
                      isCrimson ? "text-[#d8a39d]" : "text-[#6b1022]"
                    }`}
                  >
                    {div.shortTitle}
                  </div>
                  <h3
                    className={`text-2xl md:text-3xl font-display leading-[1.12] mb-2 ${
                      isCrimson ? "text-[#f6f2e7]" : "text-[#4a0b17]"
                    }`}
                  >
                    {div.headline}
                  </h3>
                  <p
                    className={`text-sm leading-[1.6] line-clamp-2 max-w-[72ch] ${
                      isCrimson ? "text-[#e8dfce]/85" : "text-[#5a4245]"
                    }`}
                  >
                    {div.intro}
                  </p>
                </div>

                <div className="w-full pt-5 mt-5 border-t border-current/15 flex items-center justify-between font-mono text-[11px] tracking-wider">
                  <span className={isCrimson ? "text-[#d4af37]" : "text-[#6b1022]"}>
                    {isSelected ? "SELECTED DIVISION" : "VIEW CAPABILITIES"}
                  </span>
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Division Detail Spotlight Card — 0px sharp corners */}
        <div
          key={active.code}
          className="wabi-card bg-[#ffffff] p-8 lg:p-12 wabi-enter"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-[#dfd6c5]">
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022]">
              {active.code}. {active.title}
            </span>
            {active.highlight && (
              <span className="font-mono text-[10px] tracking-[0.16em] border border-[#d4af37] bg-[#f6f2e7] text-[#4a0b17] px-3 py-1">
                {active.highlight}
              </span>
            )}
          </div>

          <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#4a0b17] leading-[1.06] mb-4">
            {active.headline}
          </h3>

          <p className="text-base text-[#5a4245] leading-[1.6] max-w-[72ch] mb-8">
            {active.intro}
          </p>

          <div className="mb-8">
            <div className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] mb-4">
              OUR SERVICES INCLUDE:
            </div>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
              {active.services.map((srv, si) => (
                <div
                  key={srv}
                  className="flex items-start gap-3 border-b border-[#ebe3d4] pb-2.5"
                  style={{
                    animation: `wabi-enter 420ms ease-out ${si * 40}ms both`,
                  }}
                >
                  <span className="font-mono text-[10px] text-[#d4af37] mt-1 shrink-0">
                    +
                  </span>
                  <span className="text-base text-[#4d383b]">{srv}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#dfd6c5] pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="annotation text-lg text-[#5a4245] max-w-[72ch]">
              {active.closing}
            </p>
            <Link
              href="/contact"
              className="wabi-btn-primary text-xs tracking-[0.08em] uppercase shrink-0 text-center"
            >
              Enquire {active.shortTitle} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
