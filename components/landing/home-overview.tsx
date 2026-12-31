import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FEATURED_DIVISIONS = [
  {
    code: "01",
    label: "Out of Homes & DOOH",
    title: "Billboards, transit wraps & digital LED networks.",
    href: "/services",
    image: encodeURI(
      "/images/Billboard/WhatsApp Image 2026-12-28 at 7.35.53 PM.jpeg"
    ),
    alt: "Curved corner LED digital billboards above evening city traffic",
  },
  {
    code: "02",
    label: "Print & Newspaper",
    title: "Display ads & targeted residential inserts.",
    href: "/services",
    image: encodeURI(
      "/images/Billboard/WhatsApp Image 2026-12-28 at 7.38.06 PM.jpeg"
    ),
    alt: "Street-level display advertisement panel in a residential and retail district",
  },
  {
    code: "03",
    label: "Digital & Web",
    title: "Performance growth, SEO & project websites.",
    href: "/services",
    image: encodeURI(
      "/images/Billboard/WhatsApp Image 2026-12-28 at 7.39.23 PM.jpeg"
    ),
    alt: "Digital technology keynote displaying web and AI word cloud on a wide screen",
  },
  {
    code: "04",
    label: "Site Branding & Events",
    title: "On-ground fabrication, launches & live production.",
    href: "/services",
    image: encodeURI(
      "/images/Site branding/WhatsApp Image 2026-12-28 at 7.54.54 PM.jpeg"
    ),
    alt: "Large-format real estate site branding perimeter hoarding along an access road",
  },
];

const FEATURED_PHOTOS = [
  {
    src: encodeURI(
      "/images/Government event _ Gadag  Habba _/WhatsApp Image 2026-12-22 at 11.13.33 AM (2).jpeg"
    ),
    alt: "Gadag Habba cultural festival inauguration stage with panoramic LED backdrop, truss lighting, and ceremonial lamp lighting",
    event: "GADAG HABBA",
    title: "Grand Inauguration Stage & LED Wall",
  },
  {
    src: encodeURI("/images/Mysore event/WhatsApp Image 2026-12-22 at 11.13.45 AM.jpeg"),
    alt: "Dignitaries seated on stage in front of the Mysuru Sangeeta Sugandha panoramic LED backdrop in Mysore",
    event: "MYSORE SUMMIT",
    title: "Mysuru Sangeeta Sugandha Main Stage",
  },
  {
    src: encodeURI(
      "/images/MANUFACTURER FORUM/WhatsApp Image 2026-12-22 at 11.11.27 AM (2).jpeg"
    ),
    alt: "Wide conference hall view of the 2023 Manufacturer Forum in Bangalore with dual side projection screens and main branded backdrop",
    event: "MANUFACTURER FORUM",
    title: "Corporate Summit — Bengaluru",
  },
  {
    src: encodeURI("/images/Spell bee/WhatsApp Image 2026-12-22 at 11.14.17 AM.jpeg"),
    alt: "Karnataka Spell Bee champions holding trophies and bouquets on stage during the grand finale award ceremony",
    event: "KARNATAKA SPELL BEE",
    title: "Champions Award Finale Production",
  },
];

export function HomeOverview() {
  return (
    <>
      {/* 1. Concise Identity & Industries Snapshot */}
      <section className="py-16 md:py-24 bg-[#f6f2e7] crackle-surface border-b border-[#dfd6c5]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 items-start">
            <div data-gsap="reveal">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-3 block">
                01 / One Integrated Partner
              </span>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] text-[#4a0b17] mb-5">
                Right visibility. Right audience.{" "}
                <span className="font-display-italic text-[#6b1022]">
                  Right impact.
                </span>
              </h2>
              <p className="text-lg text-[#5a4245] leading-[1.6] max-w-[72ch] mb-8">
                Instead of coordinating six separate vendors, brands partner
                with one unified team across out of homes billboards, print, digital
                growth, websites, site branding and corporate events.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="wabi-btn-primary text-xs tracking-[0.08em] uppercase inline-flex items-center gap-2"
                >
                  <span>About &amp; Founder Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/industries"
                  className="wabi-btn-ghost text-xs tracking-[0.08em] uppercase inline-flex items-center gap-2"
                >
                  <span>Industries &amp; Reach</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div data-gsap="reveal" className="wabi-card bg-[#ffffff] p-8">
              <div data-gsap="line" className="kintsugi-line w-24 mb-5" />
              <div className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] uppercase mb-3">
                CORE SECTORS WE SERVE
              </div>
              <ul className="space-y-2.5 text-base text-[#4a0b17] mb-6">
                {[
                  "Real Estate & Infrastructure",
                  "Education & Institutions",
                  "Automobiles & Mobility",
                  "Jewellery, Retail & Corporate Brands",
                ].map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 border-b border-[#ebe3d4] pb-2"
                  >
                    <span className="font-mono text-xs text-[#d4af37]">+</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/industries"
                className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#6b1022] hover:underline inline-flex items-center gap-2"
              >
                <span>Explore all 06 industries</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Services Snapshot */}
      <section className="py-16 md:py-24 bg-[#e8dfce] crackle-surface border-b border-[#c5b9a5]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div
            data-gsap="reveal"
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#c5b9a5]"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-3 block">
                02 / Capabilities
              </span>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] text-[#4a0b17]">
                Six media divisions.{" "}
                <span className="font-display-italic text-[#6b1022]">
                  One roof.
                </span>
              </h2>
            </div>
            <Link
              href="/services"
              className="wabi-btn-primary text-xs tracking-[0.08em] uppercase inline-flex items-center gap-2 self-start md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            data-gsap="stagger"
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {FEATURED_DIVISIONS.map((d, idx) => {
              const span =
                idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
              const isDark = idx === 0 || idx === 3;
              return (
                <Link
                  key={d.code}
                  href={d.href}
                  data-gsap-item
                  className={`${span} group relative overflow-hidden wabi-card p-8 flex flex-col justify-between min-h-[220px] transition-all duration-200 ${
                    isDark
                      ? "bg-[#6b1022] text-[#f6f2e7] border-[#3f0916]"
                      : "bg-[#ffffff] text-[#4a0b17] hover:border-[#6b1022]"
                  }`}
                >
                  {/* Low-opacity suitable background photo */}
                  <img
                    src={d.image}
                    alt={d.alt}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] pointer-events-none ${
                      isDark
                        ? "opacity-25 group-hover:opacity-35"
                        : "opacity-[0.14] group-hover:opacity-[0.22]"
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 pointer-events-none ${
                      isDark
                        ? "bg-gradient-to-t from-[#3f0916]/85 via-[#6b1022]/55 to-[#3f0916]/40"
                        : "bg-gradient-to-t from-[#ffffff]/92 via-[#ffffff]/72 to-[#ffffff]/52"
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between mb-6">
                    <span
                      className={`font-mono text-xs px-2.5 py-0.5 border ${
                        isDark
                          ? "border-[#d4af37]/60 text-[#d4af37] bg-[#3f0916]/60"
                          : "border-[#dfd6c5] text-[#6b1022] bg-[#f6f2e7]/90"
                      }`}
                    >
                      {d.code}
                    </span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] uppercase ${
                        isDark ? "text-[#d8a39d]" : "text-[#7a6265]"
                      }`}
                    >
                      {d.label}
                    </span>
                  </div>
                  <h3 className="relative z-10 font-display text-2xl md:text-3xl leading-tight">
                    {d.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Out-of-Home Philosophy / Brand Manifesto */}
      <section className="py-16 md:py-24 bg-[#f6f2e7] crackle-surface border-b border-[#dfd6c5]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 lg:gap-14 items-start">
            <div data-gsap="reveal">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
                03 / Why Out-of-Home
              </span>
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.35rem)] leading-[1.03] text-[#4a0b17] mb-6">
                The Power to Be Seen.{" "}
                <span className="font-display-italic text-[#6b1022] block mt-1">
                  The Power to Be Remembered.
                </span>
              </h2>

              <div data-gsap="line" className="kintsugi-line w-32 mb-6" />

              <div className="border-l-2 border-[#d4af37] pl-5 py-1.5 space-y-2">
                <p className="font-display text-xl md:text-2xl text-[#4a0b17] leading-[1.35]">
                  Because visibility creates familiarity.
                </p>
                <p className="font-display text-xl md:text-2xl text-[#4a0b17] leading-[1.35]">
                  Familiarity builds trust.
                </p>
                <p className="font-display-italic text-xl md:text-2xl text-[#6b1022] leading-[1.35]">
                  And trust creates brands people believe in.
                </p>
              </div>
            </div>

            <div
              data-gsap="reveal"
              className="wabi-card bg-[#ffffff] p-8 lg:p-10 space-y-5"
            >
              <p className="text-base md:text-lg text-[#4d383b] leading-[1.7] max-w-[70ch]">
                In a world where people scroll past thousands of advertisements,
                Out-of-Home media gives your brand something digital cannot
                always deliver — a physical presence in people&apos;s everyday
                lives.
              </p>
              <p className="text-base md:text-lg text-[#4d383b] leading-[1.7] max-w-[70ch]">
                At Magnetic Media, we put brands where life happens. From
                high-impact billboards and striking wallscapes to strategic
                out of homes locations and powerful media placements, we turn
                everyday spaces into extraordinary brand experiences.
              </p>
              <p className="text-base md:text-lg text-[#4d383b] leading-[1.7] max-w-[70ch]">
                We don&apos;t just find spaces for advertisements. We find
                opportunities for brands to become part of people&apos;s
                journeys, conversations, and memories.
              </p>

              <div className="border-t border-[#ebe3d4] pt-5 mt-2">
                <p className="annotation text-lg md:text-xl text-[#4a0b17] leading-[1.5]">
                  Because great advertising isn&apos;t just about reaching
                  people. It&apos;s about making people{" "}
                  <span className="text-[#6b1022] font-semibold">
                    notice, remember, and talk
                  </span>{" "}
                  about your brand.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Founder Quote & Featured Gallery Strip */}
      <section className="py-16 md:py-24 bg-[#3f0916] crackle-surface">
        <div className="max-w-[1280px] mx-auto px-6">
          <div
            data-gsap="reveal"
            className="border-l-2 border-[#d4af37] pl-6 py-2 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#d4af37] uppercase block mb-2">
                FOUNDER&apos;S NOTE · MADHUMITHA MAHADEVA
              </span>
              <blockquote className="font-display text-3xl md:text-4xl text-[#f6f2e7]">
                &ldquo;Behind every billboard is{" "}
                <span className="font-display-italic text-[#d8a39d]">
                  someone&apos;s dream.
                </span>
                &rdquo;
              </blockquote>
            </div>
            <Link
              href="/about#founder"
              className="border-[1.5px] border-[#d4af37]/70 text-[#f6f2e7] px-6 py-3 text-xs tracking-[0.08em] uppercase font-medium hover:bg-[#6b1022] transition-colors shrink-0 self-start lg:self-auto"
            >
              Read Full Story →
            </Link>
          </div>

          <div
            data-gsap="reveal"
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#d4af37] mb-2 block">
                04 / Live Execution Gallery
              </span>
              <h2 className="font-display text-3xl md:text-5xl text-[#f6f2e7]">
                Ideas, standing in{" "}
                <span className="font-display-italic text-[#d8a39d]">
                  the real world.
                </span>
              </h2>
            </div>
            <Link
              href="/work"
              className="bg-[#f6f2e7] text-[#6b1022] px-6 py-3 text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#e8dfce] transition-colors self-start md:self-auto inline-flex items-center gap-2"
            >
              <span>Explore Full Gallery (16)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div
            data-gsap="stagger"
            className="grid grid-cols-1 md:grid-cols-12 gap-5"
          >
            {FEATURED_PHOTOS.map((photo, idx) => {
              const span =
                idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";
              return (
                <Link
                  key={photo.title}
                  href="/work"
                  data-gsap-item
                  className={`${span} group border border-white/15 bg-[#350712] overflow-hidden hover:border-[#d4af37] transition-colors`}
                >
                  <div className="h-56 sm:h-64 w-full overflow-hidden bg-[#4a0b1a]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4 border-t border-white/10">
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.18em] text-[#d4af37] uppercase">
                        {photo.event}
                      </div>
                      <div className="font-display text-xl text-[#f6f2e7]">
                        {photo.title}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#d4af37] shrink-0" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
