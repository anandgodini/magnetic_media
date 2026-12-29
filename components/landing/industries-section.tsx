"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const INDUSTRIES = [
  {
    id: "01",
    name: "REAL ESTATE & INFRASTRUCTURE",
    featured: true,
    desc: "Building visibility for projects, developers and property brands.",
    solutions: [
      "Project launch campaigns",
      "Highway and roadside hoardings",
      "Site branding and wayfinding",
      "Newspaper insertions",
      "Digital lead generation",
      "Project websites and landing pages",
      "Corporate and launch events",
    ],
  },
  {
    id: "02",
    name: "EDUCATION & INSTITUTIONS",
    featured: false,
    desc: "Helping educational institutions reach students, parents and communities.",
    solutions: [
      "Admission campaigns",
      "Campus and surrounding-area branding",
      "Bus and transit advertising",
      "Newspaper distribution",
      "Digital admission campaigns",
      "Website development",
      "Institutional events",
    ],
  },
  {
    id: "03",
    name: "AUTOMOBILES & MOBILITY",
    featured: false,
    desc: "Creating visibility and excitement around automotive brands.",
    solutions: [
      "Vehicle launch campaigns",
      "Outdoor and transit advertising",
      "LED advertising",
      "Showroom branding",
      "Digital campaigns",
      "Product launch events",
      "Brand experiences",
    ],
  },
  {
    id: "04",
    name: "JEWELLERY & LIFESTYLE",
    featured: false,
    desc: "Creating brand presence through premium communication and strategic visibility.",
    solutions: [
      "Outdoor campaigns",
      "Newspaper advertising",
      "Festival and seasonal campaigns",
      "Store branding",
      "Digital marketing",
      "Product launches and events",
    ],
  },
  {
    id: "05",
    name: "RETAIL, FMCG & CONSUMER BRANDS",
    featured: false,
    desc: "Connecting brands with consumers across physical and digital environments.",
    solutions: [
      "Retail branding",
      "Local-area advertising",
      "Outdoor campaigns",
      "Print promotions",
      "Digital campaigns",
      "Brand activations",
    ],
  },
  {
    id: "06",
    name: "CORPORATE & INSTITUTIONAL BRANDS",
    featured: false,
    desc: "Building a professional brand presence through integrated communication.",
    solutions: [
      "Corporate branding",
      "Website development",
      "Corporate events",
      "Conferences and award shows",
      "LED and stage production",
      "Digital communication",
    ],
  },
];

export function IndustriesSection() {
  const [vis, setVis] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.08 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const realEstate = INDUSTRIES[0];
  const otherIndustries = INDUSTRIES.slice(1);

  return (
    <section
      id="industries"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#FFF4D2] scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          data-gsap="reveal"
          className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-12 border-b border-[#E6CA96]"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#EE7022] mb-4 block">
              03 / Industries We Work With
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#5B1A03]">
              Different industries.{" "}
              <span className="font-display-italic text-[#EE7022]">
                One strategic approach.
              </span>
            </h2>
          </div>
          <p className="text-base text-[#783619] leading-[1.6] max-w-[72ch]">
            Every industry has a different audience, communication challenge and
            growth objective. We bring together the right media, creative and
            execution capabilities to meet those requirements.
          </p>
        </div>

        {/* Featured Spotlight: Real Estate & Infrastructure — Sharp 0px Crimson */}
        <div
          data-gsap="scale-reveal"
          className="wabi-card bg-[#5B1A03] border-[#441202] p-8 lg:p-12 relative overflow-hidden mb-8"
        >
          <div data-gsap="line" className="kintsugi-line w-full mb-8 opacity-75" />
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="font-mono text-[10px] tracking-[0.2em] bg-[#EE7022] text-[#5B1A03] px-3 py-1 font-bold">
                  FLAGSHIP VERTICAL · {realEstate.id}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#FFC15C]">
                  END-TO-END PROJECT LAUNCH ECOSYSTEM
                </span>
              </div>
              <h3 className="font-display text-3xl sm:text-5xl text-[#FFF4D2] leading-[1.06] mb-4">
                {realEstate.name}
              </h3>
              <p className="text-base text-[#FFF4D2]/90 leading-[1.6] max-w-[72ch] mb-6">
                {realEstate.desc} From highway hoardings and approach-road
                wayfinding to newspaper inserts, project websites, digital lead
                generation and grand launch events — one unified team delivers
                it all.
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-5 border-t border-white/15">
                {[
                  "HOARDINGS",
                  "/",
                  "SITE BRANDING",
                  "/",
                  "NEWSPAPER INSERTS",
                  "/",
                  "DIGITAL LEADS",
                  "/",
                  "LAUNCH EVENT",
                ].map((step, idx) => (
                  <span
                    key={idx}
                    className={
                      step === "/"
                        ? "font-mono text-xs text-[#FFC15C]"
                        : "font-mono text-[10px] tracking-widest border border-white/25 bg-[#5B1A03] px-3 py-1 text-[#FFF4D2]"
                    }
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-white/20 bg-[#5B1A03] p-7">
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#FFC15C] mb-4 pb-3 border-b border-white/15">
                REAL ESTATE SOLUTIONS
              </div>
              <ul className="space-y-2.5">
                {realEstate.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-[#FFC15C] mt-1">
                      +
                    </span>
                    <span className="text-base text-[#FFF4D2]">{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Remaining 5 Industries + Events — Asymmetric 12-Col Zig-Zag Grid (No 3-col equal width) */}
        <div
          data-gsap="stagger"
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {otherIndustries.map((ind, i) => {
            const isHov = hovered === ind.id;
            const spanClass =
              i === 0 || i === 3 || i === 4 ? "md:col-span-7" : "md:col-span-5";
            return (
              <div
                key={ind.id}
                data-gsap-item
                onMouseEnter={() => setHovered(ind.id)}
                onMouseLeave={() => setHovered(null)}
                className={`${spanClass} wabi-card p-8 flex flex-col justify-between bg-[#ffffff] ${isHov ? "border-[#EE7022]" : "border-[#E6CA96]"
                  }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#EE7022]">
                      SECTOR {ind.id}
                    </span>
                    <span
                      className={`w-2 h-2 transition-colors ${isHov ? "bg-[#FFC15C]" : "bg-[#D4AE6E]"
                        }`}
                    />
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl text-[#5B1A03] leading-tight mb-3">
                    {ind.name}
                  </h3>
                  <p className="text-base text-[#783619] leading-[1.6] mb-6 max-w-[72ch]">
                    {ind.desc}
                  </p>
                </div>

                <div className="border-t border-[#E6CA96] pt-4">
                  <div className="font-mono text-[9px] tracking-[0.2em] text-[#EE7022] mb-3">
                    SOLUTIONS
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    {ind.solutions.map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-2 text-sm text-[#63260E]"
                      >
                        <span className="text-[#FFC15C] font-mono">+</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* Dedicated Events Vertical Card (col-span-5 paired with col-span-7) */}
          <div
            data-gsap-item
            className="md:col-span-5 wabi-card p-8 bg-[#5B1A03] border-[#5B1A03] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#FFC15C]">
                  LIVE PRODUCTION
                </span>
                <span className="font-mono text-[9px] text-[#F6E6B8] border border-[#FFC15C]/50 px-2.5 py-0.5">
                  EVENTS DIVISION
                </span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl text-[#FFF4D2] leading-tight mb-3">
                Stage, LED &amp; Launch Experiences
              </h3>
              <p className="text-base text-[#F6E6B8] leading-[1.6] mb-6">
                Corporate events treated as a serious business vertical — from
                stage design, LED wall integration and multi-camera AV
                production to high-impact vehicle and real estate launches.
              </p>
            </div>
            <div className="border-t border-white/15 pt-4 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-wider text-[#FFC15C]">
                CONCEPT / FABRICATION / SHOWCALL
              </span>
              <Link
                href="/contact"
                className="font-mono text-[10px] tracking-wider text-[#FFC15C] hover:underline"
              >
                PLAN EVENT →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
