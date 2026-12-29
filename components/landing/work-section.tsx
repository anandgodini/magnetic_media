"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

const CATEGORIES = [
  "ALL",
  "Outdoor & DOOH Campaigns",
  "Print & Newspaper Advertising",
  "Real Estate & Site Branding",
  "Digital & Website Projects",
  "Corporate Events & Experiences",
] as const;

type Category = (typeof CATEGORIES)[number];

interface ShowcaseItem {
  id: string;
  category: Exclude<Category, "ALL">;
  badge: "PORTFOLIO CAPABILITY" | "ILLUSTRATIVE CONCEPT";
  title: string;
  medium: string;
  summary: string;
  specs: string[];
}

const SHOWCASES: ShowcaseItem[] = [
  {
    id: "01",
    category: "Outdoor & DOOH Campaigns",
    badge: "PORTFOLIO CAPABILITY",
    title: "Highway & Arterial Corridor Hoardings",
    medium: "OOH & Large-Format Media",
    summary:
      "High-visibility billboards, PFT structures, and unipoles positioned using traffic-flow and sightline intelligence across key city junctions.",
    specs: ["Large-Format Billboards", "Highway Hoardings", "Printing & Mounting"],
  },
  {
    id: "02",
    category: "Outdoor & DOOH Campaigns",
    badge: "PORTFOLIO CAPABILITY",
    title: "Digital LED, Metro & BMTC Transit Networks",
    medium: "DOOH & Transit Media",
    summary:
      "Synchronised commuter visibility combining glowing DOOH LED screens, Metro branding, BMTC buses, bus shelters, and airport corridors.",
    specs: ["LED Screen Advertising", "BMTC & Metro Wraps", "Bus Shelter Panels"],
  },
  {
    id: "03",
    category: "Print & Newspaper Advertising",
    badge: "PORTFOLIO CAPABILITY",
    title: "Targeted Newspaper Inserts & Residential Drops",
    medium: "Print & Distribution",
    summary:
      "A4, A5, and custom-format inserts paired with newspaper display ads and hyper-local residential community distribution for high-intent reach.",
    specs: ["Display Advertisements", "A4 / A5 Inserts", "Locality Distribution"],
  },
  {
    id: "04",
    category: "Real Estate & Site Branding",
    badge: "PORTFOLIO CAPABILITY",
    title: "Complete Property Launch & Site Branding",
    medium: "On-Ground & Project Identity",
    summary:
      "End-to-end site transformation covering approach-road 3D direction boards, compound walls, entrance gates, wooden branding boards, and sales offices.",
    specs: ["Entrance & Gate Branding", "3D Direction Boards", "Sales Office Fabrication"],
  },
  {
    id: "05",
    category: "Digital & Website Projects",
    badge: "PORTFOLIO CAPABILITY",
    title: "Corporate Websites, Lead Funnels & Automation",
    medium: "Web & Performance Marketing",
    summary:
      "SEO-structured corporate and real estate project websites wired directly into Google Ads, Meta Ads, WhatsApp Business API, and lead capture systems.",
    specs: ["Project Websites", "Google & Meta Ads", "WhatsApp Automation"],
  },
  {
    id: "06",
    category: "Corporate Events & Experiences",
    badge: "ILLUSTRATIVE CONCEPT",
    title: "Product & Automobile Launch Stage Experience",
    medium: "Corporate Events & AV Production",
    summary:
      "Illustrative launch concept featuring custom stage architecture, high-resolution LED backdrop walls, multi-camera switching, and synchronised lighting cues.",
    specs: ["Stage Design & Fabrication", "LED Wall & AV", "Multi-Camera Production"],
  },
];

const CAPABILITY_TAGS = [
  "Outdoor Advertising & Large-Format Media",
  "Digital LED Campaigns",
  "Transit & Metro Branding",
  "Newspaper & Print Campaigns",
  "Real Estate Project Branding",
  "Corporate Websites",
  "Product & Automobile Launches",
  "Corporate Events & Stage Production",
  "LED & Audio-Visual Experiences",
];

const GALLERY_FILTERS = [
  "ALL EVENTS",
  "GADAG HABBA",
  "MYSORE SUMMIT",
  "MANUFACTURER FORUM",
  "KARNATAKA SPELL BEE",
] as const;

type GalleryFilter = (typeof GALLERY_FILTERS)[number];

interface GalleryPhoto {
  id: string;
  event: Exclude<GalleryFilter, "ALL EVENTS">;
  src: string;
  alt: string;
  title: string;
  tag: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    event: "GADAG HABBA",
    src: encodeURI("/images/Government event _ Gadag  Habba _/WhatsApp Image 2026-12-22 at 11.13.33 AM (2).jpeg"),
    alt: "Gadag Habba cultural festival inauguration stage with panoramic LED backdrop, truss lighting, and ceremonial lamp lighting",
    title: "Gadag Habba — Grand Inauguration Stage",
    tag: "STAGE & LED WALL",
  },
  {
    id: "g2",
    event: "GADAG HABBA",
    src: encodeURI("/images/Government event _ Gadag  Habba _/WhatsApp Image 2026-12-22 at 11.13.34 AM.jpeg"),
    alt: "Live concert performance on the Gadag Habba main stage with animated LED wall, laser beams, and overhead truss lighting",
    title: "Live Concert & Laser Show Production",
    tag: "LIVE AV & LIGHTING",
  },
  {
    id: "g3",
    event: "GADAG HABBA",
    src: encodeURI("/images/Government event _ Gadag  Habba _/WhatsApp Image 2026-12-22 at 11.13.31 AM.jpeg"),
    alt: "Multi-camera broadcast control desk and tripod camera setup at the Gadag Habba outdoor stadium event",
    title: "Multi-Camera Broadcast Control Rig",
    tag: "BROADCAST OPS",
  },
  {
    id: "g4",
    event: "GADAG HABBA",
    src: encodeURI("/images/Government event _ Gadag  Habba _/WhatsApp Image 2026-12-22 at 11.13.32 AM.jpeg"),
    alt: "Aerial night view of thousands of attendees gathered around the illuminated Gadag Habba festival arena",
    title: "Stadium Crowd & Festival Ground Execution",
    tag: "LARGE-SCALE EVENT",
  },
  {
    id: "m1",
    event: "MYSORE SUMMIT",
    src: encodeURI("/images/Mysore event/WhatsApp Image 2026-12-22 at 11.13.45 AM.jpeg"),
    alt: "Dignitaries seated on stage in front of the Mysuru Sangeeta Sugandha panoramic LED backdrop in Mysore",
    title: "Mysuru Sangeeta Sugandha — Main Stage",
    tag: "GOVERNMENT SUMMIT",
  },
  {
    id: "m2",
    event: "MYSORE SUMMIT",
    src: encodeURI("/images/Mysore event/WhatsApp Image 2026-12-22 at 11.13.45 AM (1).jpeg"),
    alt: "Ceremonial lamp lighting by dignitaries on stage at the Mysuru Sangeeta Sugandha cultural summit",
    title: "Ceremonial Inauguration on Stage",
    tag: "EVENT EXECUTION",
  },
  {
    id: "m3",
    event: "MYSORE SUMMIT",
    src: encodeURI("/images/Mysore event/WhatsApp Image 2026-12-22 at 11.13.45 AM (2).jpeg"),
    alt: "Keynote address at the Mysuru Sangeeta Sugandha auditorium stage with live LED screen projection",
    title: "Keynote Address & Live LED Projection",
    tag: "AV PRODUCTION",
  },
  {
    id: "m4",
    event: "MYSORE SUMMIT",
    src: encodeURI("/images/Mysore event/WhatsApp Image 2026-12-22 at 11.13.46 AM (2).jpeg"),
    alt: "Packed auditorium audience and broadcast camera setup at the Karnataka State Open University convocation hall in Mysore",
    title: "Full-Capacity Auditorium & Broadcast Setup",
    tag: "VENUE PRODUCTION",
  },
  {
    id: "f1",
    event: "MANUFACTURER FORUM",
    src: encodeURI("/images/MANUFACTURER FORUM/WhatsApp Image 2026-12-22 at 11.11.27 AM (2).jpeg"),
    alt: "Wide conference hall view of the 2023 Manufacturer Forum in Bangalore with dual side projection screens and main branded backdrop",
    title: "Manufacturer Forum 2023 — Bengaluru",
    tag: "CORPORATE CONFERENCE",
  },
  {
    id: "f2",
    event: "MANUFACTURER FORUM",
    src: encodeURI("/images/MANUFACTURER FORUM/WhatsApp Image 2026-12-22 at 11.11.28 AM (1).jpeg"),
    alt: "Executive fireside chat panel on stage in front of the 2023 Manufacturer Forum backdrop in Bangalore",
    title: "Executive Panel & Stage Design",
    tag: "STAGE BRANDING",
  },
  {
    id: "f3",
    event: "MANUFACTURER FORUM",
    src: encodeURI("/images/MANUFACTURER FORUM/WhatsApp Image 2026-12-22 at 11.11.28 AM (10).jpeg"),
    alt: "Keynote speaker addressing delegates from the podium at the Manufacturer Forum corporate conference",
    title: "Keynote Podium & Branded Backdrop",
    tag: "CONFERENCE AV",
  },
  {
    id: "f4",
    event: "MANUFACTURER FORUM",
    src: encodeURI("/images/MANUFACTURER FORUM/WhatsApp Image 2026-12-22 at 11.11.28 AM (17).jpeg"),
    alt: "Interactive audience Q&A session during the 2023 Manufacturer Forum corporate summit in Bangalore",
    title: "Delegate Engagement & Q&A Session",
    tag: "CORPORATE MEET",
  },
  {
    id: "s1",
    event: "KARNATAKA SPELL BEE",
    src: encodeURI("/images/Spell bee/WhatsApp Image 2026-12-22 at 11.14.17 AM.jpeg"),
    alt: "Karnataka Spell Bee champions holding trophies and bouquets on stage during the grand finale award ceremony",
    title: "Karnataka Spell Bee — Champions Finale",
    tag: "AWARD CEREMONY",
  },
  {
    id: "s2",
    event: "KARNATAKA SPELL BEE",
    src: encodeURI("/images/Spell bee/WhatsApp Image 2026-12-22 at 11.14.15 AM.jpeg"),
    alt: "Host engaging student finalists on the custom honeycomb-themed Karnataka Spell Bee television stage",
    title: "Custom Set Design & Show Hosting",
    tag: "SET FABRICATION",
  },
  {
    id: "s3",
    event: "KARNATAKA SPELL BEE",
    src: encodeURI("/images/Spell bee/WhatsApp Image 2026-12-22 at 11.14.19 AM.jpeg"),
    alt: "Student contestant speaking at the microphone in front of the giant LED countdown timer on the Spell Bee stage",
    title: "Interactive LED Countdown Stage",
    tag: "LED & SHOWCALL",
  },
  {
    id: "s4",
    event: "KARNATAKA SPELL BEE",
    src: encodeURI("/images/Spell bee/WhatsApp Image 2026-12-22 at 11.14.13 AM.jpeg"),
    alt: "Young participants proudly displaying their Karnataka Spell Bee certificates",
    title: "Participant Recognition & Print Collateral",
    tag: "EVENT BRANDING",
  },
];

export function WorkSection() {
  const [filter, setFilter] = useState<Category>("ALL");
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("ALL EVENTS");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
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

  const visibleItems =
    filter === "ALL"
      ? SHOWCASES
      : SHOWCASES.filter((item) => item.category === filter);

  const visiblePhotos =
    galleryFilter === "ALL EVENTS"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.event === galleryFilter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % visiblePhotos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, visiblePhotos.length]);

  return (
    <section
      id="work"
      ref={ref}
      className="py-16 md:py-24 lg:py-32 relative bg-[#FFF4D2] crackle-surface scroll-mt-[76px]"
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Asymmetric Header */}
        <div
          data-gsap="reveal"
          className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-10 mb-10 border-b border-[#E6CA96]"
        >
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#EE7022] mb-4 block">
              07 / Our Work &amp; Brand Experiences
            </span>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.02] text-[#5B1A03]">
              Ideas are powerful.{" "}
              <span className="font-display-italic text-[#EE7022]">
                Execution makes them real.
              </span>
            </h2>
          </div>
          <p className="text-base text-[#783619] leading-[1.6] max-w-[72ch]">
            Every campaign tells a story. Every location creates an opportunity.
            Every event creates an experience. We bring ideas into the real
            world through advertising, branding and execution.
          </p>
        </div>

        {/* Sharp 0px Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`font-mono text-[10px] tracking-[0.14em] uppercase px-4 py-2.5 border transition-all duration-200 ${active
                    ? "bg-[#EE7022] border-[#EE7022] text-[#5B1A03] font-semibold"
                    : "bg-[#ffffff] border-[#E6CA96] text-[#5B1A03] hover:border-[#EE7022]"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Showcase Asymmetric 12-Col Zig-Zag Grid (No 3-col equal width) */}
        <div
          data-gsap="stagger"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16"
        >
          {visibleItems.map((item, idx) => {
            const spanClass =
              idx % 4 === 0 || idx % 4 === 3 ? "md:col-span-7" : "md:col-span-5";
            return (
              <article
                key={item.id}
                data-gsap-item
                className={`${spanClass} wabi-card bg-[#ffffff] overflow-hidden group flex flex-col justify-between hover:border-[#EE7022]`}
              >
                <div>
                  <div className="h-40 border-b border-[#E6CA96] relative overflow-hidden bg-[#F6E6B8] p-6 flex flex-col justify-between">
                    <div className="flex items-center justify-between relative z-10">
                      <span className="font-mono text-[10px] text-[#EE7022] tracking-widest">
                        CASE // {item.id}
                      </span>
                      <span
                        className={`font-mono text-[9px] tracking-widest px-2.5 py-0.5 border ${item.badge === "ILLUSTRATIVE CONCEPT"
                            ? "border-[#FFC15C] text-[#5B1A03] bg-[#ffffff]"
                            : "border-[#D4AE6E] text-[#5B1A03] bg-[#FFF4D2]"
                          }`}
                      >
                        {item.badge}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <div className="font-mono text-[9px] tracking-[0.2em] text-[#783619] uppercase mb-1">
                        {item.category}
                      </div>
                      <div className="font-display text-2xl text-[#5B1A03] group-hover:text-[#EE7022] transition-colors">
                        {item.medium}
                      </div>
                    </div>
                  </div>

                  <div className="p-7">
                    <h3 className="font-display text-2xl lg:text-3xl text-[#5B1A03] leading-tight mb-3">
                      {item.title}
                    </h3>
                    <p className="text-base text-[#783619] leading-[1.6] max-w-[72ch]">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-3 border-t border-[#EFE0B0] flex flex-wrap gap-2">
                  {item.specs.map((sp) => (
                    <span
                      key={sp}
                      className="font-mono text-[9px] tracking-wider border border-[#E6CA96] bg-[#FFF4D2] px-2.5 py-1 text-[#63260E]"
                    >
                      {sp}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Event & Production Photo Gallery — Asymmetric 12-Col Masonry */}
        <div className="py-12 border-t border-[#E6CA96]">
          <div
            data-gsap="reveal"
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#EE7022] mb-3 block">
                Live Execution Gallery // Real Projects
              </span>
              <h3 className="font-display text-4xl sm:text-5xl text-[#5B1A03] leading-[1.06]">
                Ideas, standing in{" "}
                <span className="font-display-italic text-[#EE7022]">
                  the real world.
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {GALLERY_FILTERS.map((gf) => {
                const isAct = galleryFilter === gf;
                return (
                  <button
                    key={gf}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(gf);
                      setLightboxIdx(null);
                    }}
                    className={`font-mono text-[10px] tracking-[0.14em] uppercase px-4 py-2 border transition-all duration-200 ${isAct
                        ? "bg-[#EE7022] border-[#EE7022] text-[#5B1A03] font-semibold"
                        : "bg-[#ffffff] border-[#E6CA96] text-[#5B1A03] hover:border-[#EE7022]"
                      }`}
                  >
                    {gf}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            data-gsap="stagger"
            className="grid grid-cols-1 md:grid-cols-12 gap-5"
          >
            {visiblePhotos.map((photo, idx) => {
              const spanClass =
                idx % 4 === 0 || idx % 4 === 3
                  ? "md:col-span-7"
                  : "md:col-span-5";
              return (
                <button
                  key={photo.id}
                  type="button"
                  data-gsap-item
                  onClick={() => setLightboxIdx(idx)}
                  className={`${spanClass} group text-left wabi-card bg-[#ffffff] overflow-hidden hover:border-[#EE7022]`}
                >
                  <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#F6E6B8]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-[#5B1A03]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                      <span className="font-mono text-[10px] tracking-widest text-[#FFF4D2] uppercase">
                        VIEW PHOTO
                      </span>
                      <Expand className="w-4 h-4 text-[#FFC15C]" />
                    </div>
                    <span className="absolute top-3 left-3 font-mono text-[9px] tracking-widest bg-[#5B1A03]/90 text-[#FFF4D2] border border-[#FFC15C]/50 px-2.5 py-0.5">
                      {photo.tag}
                    </span>
                  </div>
                  <div className="p-5 border-t border-[#E6CA96]">
                    <div className="font-mono text-[9px] tracking-[0.18em] text-[#EE7022] uppercase mb-1">
                      {photo.event}
                    </div>
                    <div className="font-display text-xl text-[#5B1A03] leading-snug group-hover:text-[#EE7022] transition-colors">
                      {photo.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full Portfolio Capabilities Strip */}
        <div className="pt-10 border-t border-[#E6CA96]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#EE7022]">
              OUR PORTFOLIO SHOWCASES CAPABILITIES ACROSS:
            </span>
            <span className="annotation text-base text-[#783619]">
              Client-approved campaign archives &amp; event concepts available
              on request
            </span>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {CAPABILITY_TAGS.map((cap) => (
              <span
                key={cap}
                className="font-mono text-[11px] border border-[#E6CA96] bg-[#ffffff] px-3.5 py-2 text-[#5B1A03] hover:border-[#EE7022] transition-colors"
              >
                <span className="text-[#FFC15C] mr-2">+</span>
                {cap}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal (z-300 per z-index contract) */}
      {lightboxIdx !== null && visiblePhotos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-[300] bg-[#5B1A03]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-[#ffffff] border border-[#E6CA96] shadow-[0_2px_12px_rgba(0,0,0,0.06)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6CA96] bg-[#FFF4D2]">
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#EE7022] uppercase">
                  {visiblePhotos[lightboxIdx].event} /{" "}
                  {visiblePhotos[lightboxIdx].tag}
                </span>
                <h4 className="font-display text-2xl text-[#5B1A03]">
                  {visiblePhotos[lightboxIdx].title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="p-2.5 border border-[#E6CA96] bg-[#ffffff] text-[#5B1A03] hover:border-[#EE7022] hover:text-[#EE7022] transition-colors"
                aria-label="Close gallery preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#F6E6B8] flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={visiblePhotos[lightboxIdx].src}
                alt={visiblePhotos[lightboxIdx].alt}
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + visiblePhotos.length) %
                    visiblePhotos.length
                  )
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#5B1A03]/90 text-[#FFF4D2] hover:bg-[#EE7022] hover:text-[#5B1A03] transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % visiblePhotos.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#5B1A03]/90 text-[#FFF4D2] hover:bg-[#EE7022] hover:text-[#5B1A03] transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 border-t border-[#E6CA96] bg-[#FFF4D2] flex items-center justify-between gap-4">
              <p className="text-sm text-[#783619]">
                {visiblePhotos[lightboxIdx].alt}
              </p>
              <span className="font-mono text-[10px] text-[#EE7022] shrink-0">
                {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                {String(visiblePhotos.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
