"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    id: "01",
    code: "STEP 01 — DISCOVER",
    name: "DISCOVER",
    desc: "We understand your brand, business objectives, audience and requirements.",
    deliverables: [
      "Business & Growth Objective Audit",
      "Target Audience & Market Profiling",
      "Competitive Visibility Benchmark",
    ],
  },
  {
    id: "02",
    code: "STEP 02 — STRATEGISE",
    name: "STRATEGISE",
    desc: "We identify the right media, platforms, locations and opportunities.",
    deliverables: [
      "OOH & DOOH Location Intelligence",
      "Print & Digital Channel Mix",
      "Event & On-Ground Touchpoint Blueprint",
    ],
  },
  {
    id: "03",
    code: "STEP 03 — CREATE",
    name: "CREATE",
    desc: "We develop the creative direction, campaign concepts and execution plan.",
    deliverables: [
      "Campaign Visual Identity & Messaging",
      "3D Signage, Stage & Digital Creatives",
      "Production & Media Scheduling",
    ],
  },
  {
    id: "04",
    code: "STEP 04 — EXECUTE",
    name: "EXECUTE",
    desc: "We coordinate media, production, printing, installation and on-ground execution.",
    deliverables: [
      "Fabrication, Printing & Site Installation",
      "Live Digital, Print & DOOH Rollout",
      "End-to-End Event Showcalling & AV",
    ],
  },
  {
    id: "05",
    code: "STEP 05 — OPTIMISE",
    name: "OPTIMISE",
    desc: "We review campaign execution and identify opportunities to improve brand visibility and effectiveness.",
    deliverables: [
      "On-Ground Visibility & Lead Review",
      "Digital Performance & ROI Tuning",
      "Scale-Up Across Markets & Touchpoints",
    ],
  },
];

export function ApproachSection() {
  const [active, setActive] = useState(0);
  const [vis, setVis] = useState(false);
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
      () => setActive((a) => (a + 1) % STEPS.length),
      4500
    );
    return () => clearInterval(id);
  }, []);

  const step = STEPS[active];

  return (
    <section
      id="approach"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#f6f2e7] scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          className={`grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-12 border-b border-[#dfd6c5] transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
              05 / Our Approach
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#4a0b17]">
              From an idea to{" "}
              <span className="font-display-italic text-[#6b1022]">
                a brand experience.
              </span>
            </h2>
          </div>
          <p className="text-base text-[#5a4245] leading-[1.6] max-w-[72ch]">
            Every successful campaign starts with understanding. We follow a
            structured five-step methodology to ensure every activity has a
            clear purpose.
          </p>
        </div>

        {/* Sharp 0px Step Selector + Asymmetric Detail Card */}
        <div>
          <div className="flex flex-wrap gap-2 mb-8">
            {STEPS.map((s, i) => {
              const isAct = active === i;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`px-5 py-2.5 font-mono text-xs tracking-wider border transition-all duration-200 ${
                    isAct
                      ? "bg-[#6b1022] border-[#6b1022] text-[#f6f2e7]"
                      : "bg-[#ffffff] border-[#dfd6c5] text-[#4a0b17] hover:border-[#6b1022]"
                  }`}
                >
                  {s.id}. {s.name}
                </button>
              );
            })}
          </div>

          <div
            key={step.id}
            className="wabi-card bg-[#ffffff] p-8 lg:p-12 wabi-enter"
          >
            <div className="flex items-center justify-between border-b border-[#dfd6c5] pb-4 mb-8">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022]">
                {step.code}
              </span>
              <span className="font-mono text-[10px] text-[#7a6265] border border-[#dfd6c5] bg-[#f6f2e7] px-3 py-1">
                0{active + 1} / 05
              </span>
            </div>

            <div className="grid lg:grid-cols-[0.42fr_1fr] gap-8 items-start">
              <div className="border-l-2 border-[#d4af37] pl-5">
                <div className="font-display text-7xl lg:text-8xl text-[#6b1022] leading-none mb-2">
                  {step.id}
                </div>
                <h3 className="font-display text-3xl lg:text-4xl text-[#4a0b17]">
                  {step.name}
                </h3>
              </div>

              <div>
                <p className="text-lg md:text-xl text-[#4d383b] leading-[1.6] mb-8 max-w-[72ch]">
                  {step.desc}
                </p>

                <div className="border border-[#dfd6c5] bg-[#f6f2e7] p-6">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] mb-4">
                    PHASE OUTPUTS
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {step.deliverables.map((del) => (
                      <div
                        key={del}
                        className="border-l-2 border-[#d4af37] pl-3 py-1"
                      >
                        <span className="text-sm font-mono text-[#4a0b17]">
                          {del}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#dfd6c5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="annotation text-lg text-[#5a4245]">
                From the first conversation to the final execution, we work as
                an extension of your team.
              </p>
              <div className="w-36 h-[2px] bg-[#e8dfce] overflow-hidden shrink-0">
                <div
                  key={active}
                  className="h-full bg-[#d4af37]"
                  style={{
                    width: 0,
                    animation: "draw-line 4.5s linear forwards",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
