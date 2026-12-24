"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, Layers } from "lucide-react";
import { MagneticFieldCanvas } from "./magnetic-field-canvas";

const CHANNELS = [
  "Outdoor & DOOH",
  "Print & Newspaper",
  "Digital Growth",
  "Web Platforms",
  "Site Branding",
  "Corporate Events",
];

export function HeroSection() {
  const [channelIdx, setChannelIdx] = useState(0);
  const [visible, setVisible] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    setVisible(true);
  }, []);

  useEffect(() => {
    const id = setInterval(
      () => setChannelIdx((v) => (v + 1) % CHANNELS.length),
      2400
    );
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          timeZone: "Asia/Kolkata",
        })
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden pt-28 pb-20 bg-[#6b1022] crackle-surface">
      {/* Subtle particle field on the right */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[55%] pointer-events-none z-0 opacity-55">
        <MagneticFieldCanvas className="w-full h-full" />
      </div>

      {/* Organic Gold Kintsugi Seam Across Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-[1] opacity-40"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 180 L210 215 L370 155 L580 280 L760 245 L980 390 L1240 340"
          stroke="#D4AF37"
          strokeWidth="1.2"
        />
        <path
          d="M580 280 L615 470 L535 640 L570 720"
          stroke="#D4AF37"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Asymmetric Container (1280px max-width, 1.5rem side padding) */}
      <div className="max-w-[1280px] mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-end">
          {/* LEFT — Asymmetric Editorial Typography */}
          <div>
            <div
              className={`transition-all duration-[420ms] ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37]">
                  Magnetic Media Group
                </span>
                <span className="h-px w-10 bg-[#d4af37]/60" />
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#e8dfce]/85">
                  Advertising / Events / Branding
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.98] tracking-[-0.025em] text-[#f6f2e7] mb-6">
                We Make Brands <br />
                <span className="font-display-italic text-[#d8a39d]">
                  Impossible to Miss.
                </span>
              </h1>
            </div>

            <div
              className={`transition-all duration-[420ms] ease-out delay-75 ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            >
              <p className="text-lg md:text-xl text-[#f6f2e7]/90 max-w-[72ch] leading-[1.6] mb-4">
                We bring brands closer to people through powerful advertising,
                strategic media planning, impactful branding and unforgettable
                brand experiences.
              </p>
              <p className="text-base text-[#e8dfce]/80 max-w-[72ch] leading-[1.6] mb-8">
                From high-visibility billboards and outdoor campaigns to digital
                platforms, corporate events and complete on-ground branding, we
                create opportunities for brands to be seen, experienced and
                remembered.
              </p>

              {/* Handwritten-style italic margin annotation */}
              <div className="border-l-2 border-[#d4af37] pl-5 py-1.5 mb-9">
                <p className="annotation text-lg text-[#e8dfce]">
                  &ldquo;One Group. Every Touchpoint. Complete Brand Presence.&rdquo;
                </p>
              </div>

              {/* Sharp 0px Primary & Secondary Ghost Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#f6f2e7] text-[#6b1022] text-sm font-semibold tracking-[0.06em] uppercase hover:bg-[#e8dfce] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:-translate-y-[1px] transition-all duration-200"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-6 py-3 border-[1.5px] border-[#dfd6c5]/70 text-[#f6f2e7] text-sm font-medium tracking-[0.06em] uppercase hover:bg-[#3f0916] hover:border-[#d4af37] active:-translate-y-[1px] transition-all duration-200"
                >
                  <span>Let&apos;s Build Something</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT — Asymmetric Ceramic/Kintsugi Vessel Plaque */}
          <div
            className={`transition-all duration-[420ms] ease-out delay-150 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <div className="relative bg-[#3f0916] border border-[#dfd6c5]/30 p-8 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              {/* Imperfect organic gold kintsugi crack across corner */}
              <svg
                aria-hidden="true"
                viewBox="0 0 140 90"
                fill="none"
                className="absolute top-0 right-0 w-32 h-20 pointer-events-none"
              >
                <path
                  d="M140 24 L104 30 L88 54 L48 64 L22 90"
                  stroke="#D4AF37"
                  strokeWidth="1.25"
                />
                <path
                  d="M88 54 L106 78"
                  stroke="#D4AF37"
                  strokeWidth="0.85"
                  strokeOpacity="0.7"
                />
              </svg>

              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#dfd6c5]/20">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#d4af37] uppercase flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Craft &amp; Execution</span>
                </span>
                <span className="font-mono text-[10px] text-[#e8dfce]/75">
                  {time ? `${time} IST` : "BENGALURU"}
                </span>
              </div>

              <div className="mb-8">
                <div className="font-mono text-[10px] tracking-[0.16em] text-[#d8a39d] uppercase mb-2">
                  Vertical in Focus
                </div>
                <div
                  key={channelIdx}
                  className="font-display text-3xl sm:text-4xl text-[#f6f2e7] wabi-enter flex items-center gap-3"
                >
                  <Layers className="w-5 h-5 text-[#d4af37] shrink-0" />
                  <span>{CHANNELS[channelIdx]}</span>
                </div>
              </div>

              {/* Asymmetric 2-column metric cells (no 3-col equal width) */}
              <div className="grid grid-cols-[1.15fr_0.85fr] border-t border-[#dfd6c5]/20 pt-5 gap-6">
                <div className="border-r border-[#dfd6c5]/20 pr-4">
                  <div className="font-display text-4xl text-[#f6f2e7]">06</div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#e8dfce]/75 uppercase mt-1">
                    Media Divisions
                  </div>
                </div>
                <div>
                  <div className="font-display text-4xl text-[#d4af37]">360°</div>
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#e8dfce]/75 uppercase mt-1">
                    End-to-End
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#dfd6c5]/20 flex items-center justify-between font-mono text-[10px] text-[#e8dfce]/70 uppercase tracking-widest">
                <span>Bengaluru HQ</span>
                <span>Pan-India &amp; Global</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
