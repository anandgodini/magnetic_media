"use client";

import { useEffect, useRef, useState } from "react";

export function FounderSection() {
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
      id="founder"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#3f0916] crackle-surface overflow-hidden scroll-mt-[76px]"
    >
      {/* Organic Kintsugi hairline seam across background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
        preserveAspectRatio="none"
      >
        <path
          d="M0 120 L260 155 L420 95 L720 220 L940 180 L1200 260"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
      </svg>

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Asymmetric Header */}
        <div
          className={`grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-12 border-b border-white/15 transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#d4af37] mb-4 block">
              06 / About The Founder
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#f6f2e7]">
              It Started With{" "}
              <span className="font-display-italic text-[#d8a39d]">
                a Billboard.
              </span>
            </h2>
          </div>
          <p className="annotation text-xl text-[#e8dfce] lg:text-right">
            Your Dream. Standing Tall.
          </p>
        </div>

        {/* Highlighted Pull-Quote Banner — Sharp 0px corners */}
        <div
          className={`border border-white/15 border-l-2 border-l-[#d4af37] py-10 px-8 lg:px-12 bg-[#4a0b1a] relative overflow-hidden mb-10 transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#d4af37] block mb-3">
            YOUR DREAM. STANDING TALL.
          </span>
          <blockquote className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#f6f2e7] leading-[1.12]">
            &ldquo;Behind every billboard is{" "}
            <span className="font-display-italic text-[#d8a39d]">
              someone&apos;s dream.
            </span>
            &rdquo;
          </blockquote>
        </div>

        {/* Asymmetric Split: Billboard Monument + Founder Narrative */}
        <div className="grid lg:grid-cols-[0.88fr_1.12fr] gap-8 items-stretch">
          {/* Left — Sharp 0px Architectural Billboard Monument */}
          <div
            className={`border border-white/15 p-8 bg-[#350712] flex flex-col justify-between transition-all duration-[420ms] ease-out ${
              vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/15">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#e8dfce]/80">
                  ORIGIN FRAME // OOH MONUMENT
                </span>
                <span className="font-mono text-[10px] text-[#d4af37] border border-[#d4af37]/50 px-2.5 py-0.5">
                  KINTSUGI EDITION
                </span>
              </div>

              <div className="relative border border-white/15 bg-[#e8dfce] p-6 sm:p-8 overflow-hidden">
                {/* Gold kintsugi corner repair */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 120 80"
                  fill="none"
                  className="absolute top-0 left-0 w-24 h-16 pointer-events-none"
                >
                  <path
                    d="M0 32 L38 26 L60 48 L96 42 L120 0"
                    stroke="#D4AF37"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="relative border-2 border-[#6b1022] bg-[#f6f2e7] p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[9px] tracking-[0.24em] text-[#6b1022]">
                      HIGHWAY HOARDING · 40×20 FT
                    </span>
                    <span className="w-2 h-2 bg-[#d4af37]" />
                  </div>

                  <div className="font-display text-4xl sm:text-5xl text-[#4a0b17] leading-[1.02]">
                    Your Dream.
                    <br />
                    <span className="font-display-italic text-[#6b1022]">
                      Standing Tall.
                    </span>
                  </div>

                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#5a4245] mt-4">
                    FOR THE WHOLE CITY TO SEE
                  </p>
                </div>

                <div className="flex justify-center gap-24 mt-0">
                  <div className="w-3 h-16 bg-[#4a0b17] border-x border-[#d4af37]/40" />
                  <div className="w-3 h-16 bg-[#4a0b17] border-x border-[#d4af37]/40" />
                </div>

                <div className="kintsugi-line w-full" />
              </div>
            </div>

            <div className="mt-6 border border-white/15 bg-[#4a0b1a] p-6 flex items-center justify-between">
              <div>
                <div className="font-display text-2xl text-[#f6f2e7]">
                  — Madhumitha Mahadeva
                </div>
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#d4af37] mt-1">
                  FOUNDER, MAGNETIC MEDIA GROUP
                </div>
              </div>
              <div className="text-right hidden sm:block">
                <div className="font-mono text-[9px] text-[#e8dfce]/70 tracking-widest">
                  BENGALURU
                </div>
                <div className="annotation text-sm text-[#f6f2e7] mt-1">
                  I started with a billboard.
                </div>
              </div>
            </div>
          </div>

          {/* Right — Full Founder Story Card */}
          <div
            className={`border border-white/15 p-8 lg:p-12 space-y-5 bg-[#4a0b1a]/45 transition-all duration-[420ms] ease-out delay-75 ${
              vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <p className="font-mono text-xs tracking-[0.16em] text-[#d4af37] uppercase">
              Your Dream. Standing Tall.
            </p>

            <p className="text-xl text-[#f6f2e7] font-medium">
              Hi, I&apos;m Madhu, Founder of Magnetic Media Group.
            </p>

            <div className="space-y-5 text-base md:text-lg text-[#e8dfce]/90 leading-[1.6] max-w-[72ch]">
              <p>
                Most people see a billboard and see advertising space. I see
                someone&apos;s dream.
              </p>

              <p>
                I think of the founder who built a brand from nothing. Who
                nurtured it like a first child. Who gave it sleepless nights,
                heart and soul.
              </p>

              <p>
                Then one day, they look up. There it is, standing tall for the
                whole city to see.
              </p>

              <div className="border-l-2 border-[#d4af37] bg-[#350712] pl-5 py-4 pr-5 space-y-1.5">
                <p className="font-display-italic text-2xl sm:text-3xl text-[#d8a39d]">
                  The pride. The disbelief. The goosebumps.
                </p>
                <p className="text-base text-[#f6f2e7]">
                  That feeling is why I started.
                </p>
              </div>

              <p>
                I wanted to know what creates that moment. Why this location?
                What makes people stop and look? What turns a hoarding into a
                statement?
              </p>

              <p>
                The answer was bigger than a billboard. Great advertising begins
                with understanding your business, your audience and the result
                you want.
              </p>

              <p>
                So I built Magnetic Media to be a partner who takes your dream as
                seriously as you do. Today we bring outdoor, digital, print,
                branding, websites and events together under one roof.
              </p>

              <p className="text-[#f6f2e7] font-medium">
                Because every brand that began as a dream deserves to be seen.
              </p>
            </div>

            <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-display text-2xl text-[#f6f2e7]">
                I started with a billboard.{" "}
                <span className="font-display-italic text-[#d8a39d]">
                  The vision was always bigger.
                </span>
              </span>
              <span className="font-mono text-[10px] tracking-widest text-[#d4af37] uppercase">
                — MADHUMITHA MAHADEVA, FOUNDER
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
