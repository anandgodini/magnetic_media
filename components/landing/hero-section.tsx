"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Pause,
  Play,
} from "lucide-react";

const AUTOPLAY_INTERVAL_MS = 4500;

interface HeroSlide {
  id: string;
  channel: string;
  caption: string;
  location: string;
  src: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "01",
    channel: "Outdoor & DOOH",
    caption: "Iconic Curved Corner LED & Luxury Hoardings",
    location: "Prime City Junctions",
    src: encodeURI("/images/hero_section/1 (1).jpeg"),
    alt: "Curved large-format illuminated digital billboard for The World Towers above evening city traffic",
  },
  {
    id: "02",
    channel: "Highway Hoardings",
    caption: "High-Impact Expressway & Flyover Billboards",
    location: "Arterial Commuter Corridors",
    src: encodeURI("/images/hero_section/1 (2).jpeg"),
    alt: "Illuminated highway flyover billboard for Airtel 5G overlooking sunset city traffic and skyline",
  },
  {
    id: "03",
    channel: "Mall & Facade Media",
    caption: "Signature Retail Facades & Exterior LED Screens",
    location: "Garuda Mall · Bengaluru",
    src: encodeURI("/images/hero_section/1 (3).jpeg"),
    alt: "Garuda Mall in Bengaluru at dusk showcasing illuminated exterior LED display screens and outdoor branding",
  },
  {
    id: "04",
    channel: "Real Estate OOH",
    caption: "Large-Format Project Launches Along Busy Routes",
    location: "High-Traffic City Corridors",
    src: encodeURI("/images/hero_section/1 (4).jpeg"),
    alt: "Large-format Prestige Oasis real estate hoarding overlooking golden-hour urban flyover traffic",
  },
];

export function HeroSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [time, setTime] = useState("");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setVisible(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIdx(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const autoplayActive = !isPaused && !isHovered && !prefersReducedMotion;

  useEffect(() => {
    if (!emblaApi || !autoplayActive) return;
    const id = setInterval(() => {
      emblaApi.scrollNext();
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(id);
  }, [emblaApi, autoplayActive]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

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

  const activeSlide = HERO_SLIDES[activeIdx] ?? HERO_SLIDES[0];

  return (
    <section
      data-gsap="hero"
      className="relative min-h-[100dvh] flex items-center overflow-hidden pt-28 pb-20 bg-[#5B1A03]"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") scrollPrev();
        if (e.key === "ArrowRight") scrollNext();
      }}
    >
      {/* Synced Ambient Full-Bleed Real Image Crossfade Background */}
      <div
        data-gsap="hero-bg"
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
      >
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.src}
            alt=""
            aria-hidden="true"
            loading={idx === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[900ms] ease-out ${idx === activeIdx
                ? "opacity-100 scale-105"
                : "opacity-0 scale-100"
              }`}
          />
        ))}
        {/* Lighter editorial scrim so hero_section imagery shows through clearly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3f0916]/80 via-[#3f0916]/48 to-[#3f0916]/24" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3f0916]/55 via-transparent to-[#3f0916]/35" />
      </div>

      {/* Organic Gold Kintsugi Seam Across Background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-[1] opacity-35"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 180 L210 215 L370 155 L580 280 L760 245 L980 390 L1240 340"
          stroke="#FFC15C"
          strokeWidth="1.2"
        />
        <path
          d="M580 280 L615 470 L535 640 L570 720"
          stroke="#FFC15C"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Asymmetric Container (1280px max-width, 1.5rem side padding) */}
      <div className="max-w-[1280px] mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-14 items-center">
          {/* LEFT — Asymmetric Editorial Typography */}
          <div data-gsap="hero-content" className="will-change-transform">
            <div
              className={`transition-all duration-[420ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#FFC15C]">
                  Magnetic Media Group
                </span>
                <span className="h-px w-10 bg-[#FFC15C]/60" />
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#F6E6B8]/85">
                  Advertising / Events / Branding
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.75rem,5.6vw,5rem)] leading-[0.98] tracking-[-0.025em] text-[#FFF4D2] mb-6">
                We Make Brands <br />
                <span className="font-display-italic text-[#FFC15C]">
                  Impossible to Miss.
                </span>
              </h1>
            </div>

            <div
              className={`transition-all duration-[420ms] ease-out delay-75 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
            >
              <p className="text-lg md:text-xl text-[#FFF4D2]/92 max-w-[68ch] leading-[1.6] mb-4">
                We bring brands closer to people through powerful advertising,
                strategic media planning, impactful branding and unforgettable
                brand experiences.
              </p>
              <p className="text-base text-[#F6E6B8]/85 max-w-[68ch] leading-[1.6] mb-8">
                From high-visibility billboards and outdoor campaigns to digital
                platforms, corporate events and complete on-ground branding, we
                create opportunities for brands to be seen, experienced and
                remembered.
              </p>

              {/* Handwritten-style italic margin annotation */}
              <div className="border-l-2 border-[#FFC15C] pl-5 py-1.5 mb-9">
                <p className="annotation text-lg text-[#F6E6B8]">
                  &ldquo;One Group. Every Touchpoint. Complete Brand Presence.&rdquo;
                </p>
              </div>

              {/* Sharp 0px Primary & Secondary Ghost Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-[#EE7022] text-[#5B1A03] text-sm font-bold tracking-[0.06em] uppercase hover:bg-[#FFC15C] hover:shadow-[0_2px_8px_rgba(0,0,0,0.16)] active:-translate-y-[1px] transition-all duration-200"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-6 py-3 border-[1.5px] border-[#E6CA96]/70 text-[#FFF4D2] text-sm font-medium tracking-[0.06em] uppercase hover:bg-[#5B1A03] hover:border-[#FFC15C] active:-translate-y-[1px] transition-all duration-200"
                >
                  <span>Let&apos;s Build Something</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT — Editorial Real-Image Auto-Play Swiper Plaque */}
          <div
            data-gsap="hero-swiper"
            className={`will-change-transform transition-all duration-[420ms] ease-out delay-150 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative bg-[#5B1A03]/95 border border-[#E6CA96]/35 shadow-[0_8px_28px_rgba(0,0,0,0.28)]">
              {/* Top Plaque Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E6CA96]/20">
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#FFC15C] uppercase flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Craft &amp; Execution</span>
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-[#F6E6B8]/80">
                    {activeSlide.id} / {String(HERO_SLIDES.length).padStart(2, "0")}
                  </span>
                  <span className="h-3 w-px bg-[#E6CA96]/25" />
                  <span className="font-mono text-[10px] text-[#F6E6B8]/75">
                    {time ? `${time} IST` : "BENGALURU"}
                  </span>
                </div>
              </div>

              {/* Embla Auto-Play Swiper Viewport */}
              <div
                className="relative overflow-hidden cursor-grab active:cursor-grabbing"
                ref={emblaRef}
                role="region"
                aria-roledescription="carousel"
                aria-label="Magnetic Media Group real campaign showcase"
              >
                <div className="flex">
                  {HERO_SLIDES.map((slide, idx) => (
                    <div
                      key={slide.id}
                      className="min-w-0 shrink-0 grow-0 basis-full relative h-[260px] sm:h-[300px] lg:h-[320px] bg-[#360E01]"
                    >
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        className="w-full h-full object-cover select-none"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#5B1A03]/85 via-transparent to-[#5B1A03]/15 pointer-events-none" />
                      <div className="absolute top-3 left-3 font-mono text-[9px] tracking-[0.18em] uppercase bg-[#5B1A03]/88 text-[#FFC15C] border border-[#FFC15C]/50 px-2.5 py-1">
                        {slide.location}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={scrollPrev}
                  aria-label="Previous slide"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-[#5B1A03]/85 border border-[#E6CA96]/35 text-[#FFF4D2] hover:bg-[#EE7022] hover:text-[#5B1A03] hover:border-[#FFC15C] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={scrollNext}
                  aria-label="Next slide"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center bg-[#5B1A03]/85 border border-[#E6CA96]/35 text-[#FFF4D2] hover:bg-[#EE7022] hover:text-[#5B1A03] hover:border-[#FFC15C] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Active Slide Caption + Auto-Play Controls */}
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#FFC15C] uppercase mb-1">
                      Vertical in Focus
                    </div>
                    <div
                      key={activeSlide.id}
                      className="font-display text-2xl sm:text-3xl text-[#FFF4D2] wabi-enter flex items-center gap-2.5"
                    >
                      <Layers className="w-4 h-4 text-[#FFC15C] shrink-0" />
                      <span className="truncate">{activeSlide.channel}</span>
                    </div>
                    <p className="text-sm text-[#F6E6B8]/80 mt-1">
                      {activeSlide.caption}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPaused((p) => !p)}
                    aria-label={
                      isPaused ? "Resume autoplay" : "Pause autoplay"
                    }
                    title={isPaused ? "Resume autoplay" : "Pause autoplay"}
                    className="w-8 h-8 shrink-0 flex items-center justify-center border border-[#E6CA96]/30 text-[#F6E6B8] hover:border-[#FFC15C] hover:text-[#FFC15C] transition-colors cursor-pointer"
                  >
                    {isPaused ? (
                      <Play className="w-3.5 h-3.5" />
                    ) : (
                      <Pause className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Progress Bar Slide Indicators */}
                <div
                  className="grid grid-cols-4 gap-1.5 mb-5"
                  role="tablist"
                  aria-label="Choose campaign slide"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isCurrent = idx === activeIdx;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`Show slide ${idx + 1}: ${slide.channel}`}
                        onClick={() => scrollTo(idx)}
                        className="relative h-1 bg-[#E6CA96]/20 overflow-hidden cursor-pointer group"
                      >
                        {isCurrent ? (
                          <span
                            key={`${activeIdx}-${autoplayActive}`}
                            className="absolute inset-0 bg-[#FFC15C] origin-left"
                            style={
                              autoplayActive
                                ? {
                                  animation: `hero-progress ${AUTOPLAY_INTERVAL_MS}ms linear forwards`,
                                }
                                : undefined
                            }
                          />
                        ) : (
                          <span
                            className={`absolute inset-0 transition-colors ${idx < activeIdx
                                ? "bg-[#FFC15C]/55"
                                : "bg-transparent group-hover:bg-[#E6CA96]/40"
                              }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Asymmetric 2-column metric cells */}
                <div className="grid grid-cols-[1.15fr_0.85fr] border-t border-[#E6CA96]/20 pt-4 gap-5">
                  <div className="border-r border-[#E6CA96]/20 pr-4">
                    <div className="font-display text-3xl text-[#FFF4D2]">
                      06
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[#F6E6B8]/75 uppercase mt-0.5">
                      Media Divisions
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl text-[#FFC15C]">
                      360°
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[#F6E6B8]/75 uppercase mt-0.5">
                      End-to-End
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E6CA96]/20 flex items-center justify-between font-mono text-[10px] text-[#F6E6B8]/70 uppercase tracking-widest">
                  <span>Bengaluru HQ</span>
                  <span>Pan-India &amp; Global</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
