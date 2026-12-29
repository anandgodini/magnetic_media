"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const QUICK_LINKS = [
  { name: "Home", href: "/" },
  { name: "About & Founder", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Industries & Reach", href: "/industries" },
  { name: "Our Work & Gallery", href: "/work" },
  { name: "Contact Us", href: "/contact" },
];

const SERVICE_LINKS = [
  { name: "OOH & DOOH Advertising", href: "/services" },
  { name: "Print Media", href: "/services" },
  { name: "Digital Marketing", href: "/services" },
  { name: "Website Development", href: "/services" },
  { name: "Site & Corporate Branding", href: "/services" },
  { name: "Corporate Events", href: "/services" },
];

export function FooterSection() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour12: false,
          timeZone: "Asia/Kolkata",
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="py-16 md:py-20 border-t border-[#dfd6c5] bg-[#f6f2e7] crackle-surface relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Asymmetric Top Row — Brand + Links */}
        <div
          data-gsap="stagger"
          className="pb-14 border-b border-[#dfd6c5] grid lg:grid-cols-[1.3fr_0.85fr_0.85fr] gap-10"
        >
          <div data-gsap-item>
            <Link href="/" className="inline-block mb-5 group">
              <img
                src="/logo.png"
                alt="Magnetic Media Group — Advertising, Events, Branding"
                className="h-20 w-auto object-contain block transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </Link>

            <div className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] uppercase mb-3">
              Advertising / Events / Branding
            </div>

            <p className="text-base text-[#5a4245] leading-[1.6] max-w-[42ch]">
              We bring brands to life through strategic advertising, powerful
              visibility, digital solutions and memorable brand experiences.
            </p>

            <div className="mt-6 inline-block border-l-2 border-[#d4af37] pl-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#4a0b17] uppercase">
                Attract. Engage. Convert.
              </span>
            </div>
          </div>

          <div data-gsap-item>
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] uppercase mb-5">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.name}>
                  <Link
                    href={l.href}
                    className="text-base text-[#5a4245] hover:text-[#6b1022] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="text-[#d4af37] font-mono text-xs">/</span>
                    <span>{l.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-gsap-item>
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] uppercase mb-5">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((l) => (
                <li key={l.name}>
                  <Link
                    href={l.href}
                    className="text-base text-[#5a4245] hover:text-[#6b1022] transition-colors inline-flex items-center gap-2"
                  >
                    <span className="text-[#d4af37] font-mono text-xs">+</span>
                    <span>{l.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div data-gsap="line" className="kintsugi-line w-full" />

        {/* Subtle Watermark + Right Metadata */}
        <div className="pt-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="w-full md:w-auto overflow-hidden">
            <h2
              data-gsap="watermark"
              className="font-display text-[11vw] md:text-[7vw] leading-[0.84] tracking-tight text-[#4a0b17]/[0.08] font-bold select-none pointer-events-none will-change-transform"
            >
              MAGNETIC MEDIA.
            </h2>
          </div>

          <div className="flex flex-col gap-3 md:text-right shrink-0">
            <p className="font-display text-xl text-[#4a0b17]">
              We Make Brands{" "}
              <span className="font-display-italic text-[#6b1022]">
                Impossible to Miss.
              </span>
            </p>
            <div className="flex items-center md:justify-end gap-4">
              <span className="font-mono text-[10px] text-[#7a6265] tabular-nums">
                {time ? `${time} IST` : "--:--:-- IST"}
              </span>
              <span className="font-mono text-[10px] text-[#6b1022] tracking-widest border border-[#d4af37]/60 px-2.5 py-0.5">
                BENGALURU
              </span>
            </div>
            <p className="font-mono text-[10px] text-[#7a6265] tracking-wider">
              © 2026 Magnetic Media Group. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
