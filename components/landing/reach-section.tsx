"use client";

import { useEffect, useRef, useState } from "react";

const CORRIDORS = [
  {
    zone: "Bengaluru",
    scope: "HEADQUARTERS",
    formats: "OOH · DOOH · Metro · BMTC · Events",
    mode: "DIRECT EXECUTION HUB",
    reach: 100,
  },
  {
    zone: "Karnataka",
    scope: "STATEWIDE NETWORK",
    formats: "Highways · Tier-2 Cities · Site Branding · Print",
    mode: "REGIONAL COORDINATION",
    reach: 92,
  },
  {
    zone: "Pan-India",
    scope: "NATIONAL PRESENCE",
    formats: "Metro Corridors · Airports · Multi-City Launches",
    mode: "PARTNER EXECUTION",
    reach: 86,
  },
  {
    zone: "International",
    scope: "GLOBAL MEDIA SUPPORT",
    formats: "Cross-Border Media Coordination & Digital Campaigns",
    mode: "GLOBAL PARTNERSHIPS",
    reach: 74,
  },
];

export function ReachSection() {
  const [vis, setVis] = useState(false);
  const [active, setActive] = useState(0);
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
      () => setActive((a) => (a + 1) % CORRIDORS.length),
      2200
    );
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="reach"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#e8dfce] crackle-surface scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          className={`grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-12 border-b border-[#c5b9a5] transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
              08 / Our Reach
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#4a0b17]">
              Local understanding.{" "}
              <span className="font-display-italic text-[#6b1022]">
                Wider possibilities.
              </span>
            </h2>
          </div>
          <p className="text-base text-[#5a4245] leading-[1.6] max-w-[72ch]">
            Headquartered in Bengaluru, Magnetic Media Group works with brands
            across Karnataka, India and international markets through media
            coordination and execution partnerships.
          </p>
        </div>

        {/* Sharp 0px Network Matrix */}
        <div className="wabi-card overflow-hidden bg-[#ffffff]">
          <div className="overflow-x-auto">
            <div className="min-w-[680px]">
              <div className="grid grid-cols-[180px_180px_1fr_180px_140px] border-b border-[#dfd6c5] bg-[#f6f2e7] px-8 py-4">
                {[
                  "MARKET",
                  "FOOTPRINT",
                  "CAPABILITIES",
                  "EXECUTION",
                  "COVERAGE",
                ].map((h) => (
                  <span
                    key={h}
                    className="font-mono text-[9px] text-[#7a6265] tracking-widest font-medium"
                  >
                    {h}
                  </span>
                ))}
              </div>

              {CORRIDORS.map((c, i) => (
                <div
                  key={c.zone}
                  onClick={() => setActive(i)}
                  className={`cursor-pointer grid grid-cols-[180px_180px_1fr_180px_140px] px-8 py-5 border-b border-[#dfd6c5] last:border-b-0 transition-all duration-200 ${
                    active === i ? "bg-[#6b1022]" : "hover:bg-[#f6f2e7]"
                  } ${
                    vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2 h-2 transition-colors shrink-0 ${
                        active === i ? "bg-[#d4af37]" : "bg-[#c5b9a5]"
                      }`}
                    />
                    <span
                      className={`font-display text-2xl ${
                        active === i ? "text-[#f6f2e7]" : "text-[#4a0b17]"
                      }`}
                    >
                      {c.zone}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[10px] tracking-wider self-center ${
                      active === i ? "text-[#d4af37]" : "text-[#7a6265]"
                    }`}
                  >
                    {c.scope}
                  </span>

                  <span
                    className={`font-mono text-xs self-center pr-4 ${
                      active === i ? "text-[#f6f2e7]" : "text-[#4d383b]"
                    }`}
                  >
                    {c.formats}
                  </span>

                  <span
                    className={`font-mono text-[10px] self-center ${
                      active === i ? "text-[#e8dfce]" : "text-[#5a4245]"
                    }`}
                  >
                    {c.mode}
                  </span>

                  <div className="flex items-center gap-2 self-center">
                    <div
                      className={`flex-1 h-1.5 overflow-hidden ${
                        active === i ? "bg-[#3f0916]" : "bg-[#e8dfce]"
                      }`}
                    >
                      <div
                        className={`h-full transition-all duration-300 ${
                          active === i ? "bg-[#d4af37]" : "bg-[#6b1022]"
                        }`}
                        style={{
                          width: `${c.reach}%`,
                          opacity: active === i ? 1 : 0.6,
                        }}
                      />
                    </div>
                    <span
                      className={`font-mono text-[10px] w-8 text-right ${
                        active === i ? "text-[#f6f2e7]" : "text-[#5a4245]"
                      }`}
                    >
                      {c.reach}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Reach Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs tracking-[0.2em] text-[#4a0b17] uppercase">
            Bengaluru <span className="text-[#d4af37]">/</span> Karnataka{" "}
            <span className="text-[#d4af37]">/</span> Pan-India{" "}
            <span className="text-[#d4af37]">/</span> International Media
            Support
          </div>
          <span className="annotation text-base text-[#5a4245]">
            Coordinated multi-location brand presence
          </span>
        </div>
      </div>
    </section>
  );
}
