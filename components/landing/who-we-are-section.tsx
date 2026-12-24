"use client";

import { useEffect, useRef, useState } from "react";

const PILLAR_NODES = [
  { code: "OOH", label: "Outdoor & DOOH" },
  { code: "PRT", label: "Print & Newspaper" },
  { code: "DIG", label: "Digital Growth" },
  { code: "WEB", label: "Website Presence" },
  { code: "SIT", label: "Site Branding" },
  { code: "EVT", label: "Corporate Events" },
];

export function WhoWeAreSection() {
  const [vis, setVis] = useState(false);
  const [activeNode, setActiveNode] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVis(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const id = setInterval(
      () => setActiveNode((n) => (n + 1) % PILLAR_NODES.length),
      1800
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="who-we-are"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#f6f2e7] crackle-surface scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          className={`grid lg:grid-cols-[1.25fr_0.75fr] gap-8 items-end pb-10 mb-12 border-b border-[#dfd6c5] transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
              01 / Who We Are
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#4a0b17]">
              More than advertising.{" "}
              <span className="font-display-italic text-[#6b1022]">
                A partner in brand growth.
              </span>
            </h2>
          </div>
          <div className="lg:text-right">
            <p className="annotation text-lg text-[#5a4245]">
              One integrated roof — from quiet insight to citywide execution.
            </p>
          </div>
        </div>

        {/* Asymmetric 2-Column Split (1.2fr / 0.8fr) */}
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-stretch">
          {/* Left Narrative Card — Sharp 0px corners */}
          <div
            className={`wabi-card bg-[#ffffff] p-8 lg:p-12 flex flex-col justify-between relative transition-all duration-[420ms] ease-out ${
              vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Delicate Kintsugi corner seam */}
            <div className="kintsugi-line w-28 mb-6" />

            <div className="space-y-5 text-base md:text-lg text-[#4d383b] leading-[1.6] max-w-[72ch]">
              <p className="text-xl md:text-2xl text-[#4a0b17] font-medium leading-[1.45]">
                At Magnetic Media Group, we believe that great brands deserve
                more than visibility. They deserve the{" "}
                <span className="text-[#6b1022] font-semibold">
                  right visibility
                </span>
                , the{" "}
                <span className="text-[#6b1022] font-semibold">
                  right audience
                </span>{" "}
                and the{" "}
                <span className="text-[#6b1022] font-semibold">
                  right impact
                </span>
                .
              </p>
              <p>
                We are an integrated advertising, branding and events company
                that brings multiple communication channels together under one
                roof.
              </p>
              <p>
                Our expertise spans Outdoor and Digital Out-of-Home Advertising
                (OOH &amp; DOOH), print media, digital marketing, website
                development, project and site branding, corporate events and
                end-to-end brand execution.
              </p>
              <p>
                Whether it is a real estate developer creating market presence,
                an automobile brand launching its latest vehicle, an educational
                institution driving admissions, or a jewellery brand building
                customer awareness, we develop communication opportunities that
                bring brands closer to their audience.
              </p>
              <p>
                We don&apos;t believe in simply executing briefs. We believe in
                understanding the objective, challenging conventional thinking
                and creating solutions that deliver meaningful brand presence.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#dfd6c5]">
              <p className="font-display text-2xl lg:text-3xl text-[#4a0b17]">
                We are your media partners,{" "}
                <span className="font-display-italic text-[#6b1022]">
                  not just another agency.
                </span>
              </p>
            </div>
          </div>

          {/* Right Integrated Advantage Card */}
          <div
            className={`wabi-card bg-[#ffffff] p-8 flex flex-col justify-between transition-all duration-[420ms] ease-out delay-75 ${
              vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#dfd6c5]">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#5a4245]">
                  THE INTEGRATED ADVANTAGE
                </span>
                <span className="font-mono text-[10px] text-[#6b1022] border border-[#d4af37] px-2.5 py-0.5">
                  ZERO FRAGMENTATION
                </span>
              </div>

              <p className="text-sm text-[#5a4245] leading-relaxed mb-6">
                Instead of coordinating six separate vendors, clients partner
                with one unified team across physical and digital touchpoints.
              </p>

              {/* Asymmetric 12-col staggered cells */}
              <div className="grid grid-cols-12 gap-3 mb-8">
                {PILLAR_NODES.map((node, i) => {
                  const isActive = activeNode === i;
                  const colSpan =
                    i % 3 === 0 ? "col-span-7" : i % 3 === 1 ? "col-span-5" : "col-span-12";
                  return (
                    <button
                      key={node.code}
                      type="button"
                      onClick={() => setActiveNode(i)}
                      className={`${colSpan} text-left border p-4 transition-all duration-200 relative ${
                        isActive
                          ? "border-[#6b1022] bg-[#6b1022]"
                          : "border-[#dfd6c5] bg-[#f6f2e7] hover:border-[#6b1022]"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className={`font-mono text-[10px] tracking-widest ${
                            isActive ? "text-[#d4af37]" : "text-[#7a6265]"
                          }`}
                        >
                          {node.code}
                        </span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 bg-[#d4af37]" />
                        )}
                      </div>
                      <div
                        className={`font-display text-lg transition-colors ${
                          isActive ? "text-[#f6f2e7]" : "text-[#4a0b17]"
                        }`}
                      >
                        {node.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border border-[#dfd6c5] bg-[#e8dfce] p-5 flex items-center justify-between">
              <div>
                <div className="font-mono text-[9px] tracking-[0.2em] text-[#7a6265]">
                  UNIFIED COORDINATION
                </div>
                <div className="font-display text-2xl text-[#4a0b17] mt-1">
                  One Partner ·{" "}
                  <span className="font-display-italic text-[#6b1022]">
                    Six Verticals
                  </span>
                </div>
              </div>
              <span className="font-mono text-xs text-[#6b1022] border border-[#d4af37] px-2.5 py-1">
                06
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
