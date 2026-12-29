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
      className="py-16 md:py-24 lg:py-32 relative bg-[#F6E6B8] crackle-surface scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          data-gsap="reveal"
          className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-12 border-b border-[#D4AE6E]"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#EE7022] mb-4 block">
              08 / Our Reach
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#5B1A03]">
              Local understanding.{" "}
              <span className="font-display-italic text-[#EE7022]">
                Wider possibilities.
              </span>
            </h2>
          </div>
          <p className="text-base text-[#783619] leading-[1.6] max-w-[72ch]">
            Headquartered in Bengaluru, Magnetic Media Group works with brands
            across Karnataka, India and international markets through media
            coordination and execution partnerships.
          </p>
        </div>

        {/* Sharp 0px Network Matrix */}
        <div data-gsap="reveal" className="wabi-card overflow-hidden bg-[#ffffff]">
          <div className="overflow-x-auto">
            <div data-gsap="stagger" className="min-w-[680px]">
              <div className="grid grid-cols-[180px_180px_1fr_180px_140px] border-b border-[#E6CA96] bg-[#FFF4D2] px-8 py-4">
                {[
                  "MARKET",
                  "FOOTPRINT",
                  "CAPABILITIES",
                  "EXECUTION",
                  "COVERAGE",
                ].map((h) => (
                  <span
                    key={h}
                    className="font-mono text-[9px] text-[#8C4B2B] tracking-widest font-medium"
                  >
                    {h}
                  </span>
                ))}
              </div>

              {CORRIDORS.map((c, i) => (
                <div
                  key={c.zone}
                  data-gsap-item
                  onClick={() => setActive(i)}
                  className={`cursor-pointer grid grid-cols-[180px_180px_1fr_180px_140px] px-8 py-5 border-b border-[#E6CA96] last:border-b-0 transition-colors duration-200 ${active === i ? "bg-[#5B1A03]" : "hover:bg-[#FFF4D2]"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-2 h-2 transition-colors shrink-0 ${active === i ? "bg-[#FFC15C]" : "bg-[#D4AE6E]"
                        }`}
                    />
                    <span
                      className={`font-display text-2xl ${active === i ? "text-[#FFF4D2]" : "text-[#5B1A03]"
                        }`}
                    >
                      {c.zone}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[10px] tracking-wider self-center ${active === i ? "text-[#FFC15C]" : "text-[#8C4B2B]"
                      }`}
                  >
                    {c.scope}
                  </span>

                  <span
                    className={`font-mono text-xs self-center pr-4 ${active === i ? "text-[#FFF4D2]" : "text-[#63260E]"
                      }`}
                  >
                    {c.formats}
                  </span>

                  <span
                    className={`font-mono text-[10px] self-center ${active === i ? "text-[#F6E6B8]" : "text-[#783619]"
                      }`}
                  >
                    {c.mode}
                  </span>

                  <div className="flex items-center gap-2 self-center">
                    <div
                      className={`flex-1 h-1.5 overflow-hidden ${active === i ? "bg-[#5B1A03]" : "bg-[#F6E6B8]"
                        }`}
                    >
                      <div
                        className={`h-full transition-all duration-300 ${active === i ? "bg-[#FFC15C]" : "bg-[#EE7022]"
                          }`}
                        style={{
                          width: `${c.reach}%`,
                          opacity: active === i ? 1 : 0.6,
                        }}
                      />
                    </div>
                    <span
                      className={`font-mono text-[10px] w-8 text-right ${active === i ? "text-[#FFF4D2]" : "text-[#783619]"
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
          <div className="font-mono text-xs tracking-[0.2em] text-[#5B1A03] uppercase">
            Bengaluru <span className="text-[#FFC15C]">/</span> Karnataka{" "}
            <span className="text-[#FFC15C]">/</span> Pan-India{" "}
            <span className="text-[#FFC15C]">/</span> International Media
            Support
          </div>
          <span className="annotation text-base text-[#783619]">
            Coordinated multi-location brand presence
          </span>
        </div>
      </div>
    </section>
  );
}
