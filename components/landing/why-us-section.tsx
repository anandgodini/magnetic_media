"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const PILLARS = [
  {
    id: "01",
    tag: "OBJECTIVE FIRST",
    title: "Strategic Thinking",
    desc: "We understand your business, target audience and communication objectives before recommending solutions.",
  },
  {
    id: "02",
    tag: "UNDER ONE ROOF",
    title: "Integrated Capabilities",
    desc: "Outdoor, print, digital, branding and events — multiple capabilities coordinated through one partner.",
  },
  {
    id: "03",
    tag: "CONCEPT TO INSTALL",
    title: "End-to-End Execution",
    desc: "From planning and media coordination to creative production, printing, installation and execution.",
  },
  {
    id: "04",
    tag: "SECTOR DEPTH",
    title: "Industry Understanding",
    desc: "We work across diverse sectors and understand that every industry requires a different communication approach.",
  },
  {
    id: "05",
    tag: "SPATIAL PRECISION",
    title: "Location & Audience Intelligence",
    desc: "We look beyond media availability and consider audience movement, location relevance and visibility.",
  },
  {
    id: "06",
    tag: "OWNERSHIP",
    title: "Partnership Mindset",
    desc: "We don't simply take instructions and execute. We participate, question, suggest and take ownership of the execution process.",
  },
];

export function WhyUsSection() {
  const [vis, setVis] = useState(false);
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

  return (
    <section
      id="why-us"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#e8dfce] crackle-surface scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          className={`grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end pb-10 mb-12 border-b border-[#c5b9a5] transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
              04 / Why Magnetic Media Group
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#4a0b17]">
              We think beyond{" "}
              <span className="font-display-italic text-[#6b1022]">
                the brief.
              </span>
            </h2>
          </div>

          <div className="border-l-2 border-[#d4af37] pl-5 space-y-1.5">
            <p className="text-sm text-[#5a4245]">
              A conventional advertising approach begins with a requirement.
            </p>
            <p className="text-lg text-[#4a0b17] font-medium">
              Our approach begins with a question:{" "}
              <span className="font-display-italic text-[#6b1022]">
                What does the brand actually want to achieve?
              </span>
            </p>
          </div>
        </div>

        {/* Asymmetric 12-Col Zig-Zag Pillars Grid (No 3-col equal width) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          {PILLARS.map((p, i) => {
            const spanClass =
              i === 0 || i === 3 || i === 4 ? "md:col-span-7" : "md:col-span-5";
            return (
              <div
                key={p.id}
                className={`${spanClass} wabi-card p-8 bg-[#ffffff] transition-all duration-[420ms] ease-out group hover:border-[#6b1022] ${
                  vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-xs text-[#6b1022] border border-[#d4af37] px-2.5 py-0.5">
                    {p.id}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#7a6265] bg-[#f6f2e7] px-3 py-1 border border-[#dfd6c5]">
                    {p.tag}
                  </span>
                </div>

                <h3 className="font-display text-2xl lg:text-3xl text-[#4a0b17] leading-tight mb-3 group-hover:text-[#6b1022] transition-colors">
                  {p.title}
                </h3>

                <p className="text-base text-[#5a4245] leading-[1.6] max-w-[72ch]">
                  {p.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Commitment Banner */}
        <div className="wabi-card bg-[#ffffff] px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display text-2xl sm:text-3xl text-[#4a0b17] text-center sm:text-left">
            Our commitment is simple:{" "}
            <span className="font-display-italic text-[#6b1022]">
              Your Growth Is Our Responsibility.
            </span>
          </p>
          <Link
            href="/contact"
            className="wabi-btn-primary text-xs tracking-[0.08em] uppercase shrink-0"
          >
            Partner With Us →
          </Link>
        </div>
      </div>
    </section>
  );
}
