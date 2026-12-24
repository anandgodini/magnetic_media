"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About & Founder", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Industries & Reach", href: "/industries" },
  { name: "Our Work", href: "/work" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const docH =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] bg-[#f6f2e7] border-b border-[#dfd6c5] transition-all duration-200 ${
          scrolled ? "py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.08)]" : "py-4"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between gap-6">
          {/* Transparent Logo */}
          <Link href="/" className="flex items-center group shrink-0">
            <img
              src="/logo.png"
              alt="Magnetic Media Group — Advertising, Events, Branding"
              className="h-11 w-auto object-contain block transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop links — Cormorant Garamond 0.875rem weight 500 */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
            {navLinks.map((link) => {
              const isAct = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`ui-label relative pb-1 transition-colors duration-200 whitespace-nowrap ${
                    isAct
                      ? "text-[#6b1022] font-medium"
                      : "text-[#4a0b17]/75 hover:text-[#6b1022]"
                  }`}
                >
                  {link.name}
                  {isAct && (
                    <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#d4af37]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA — Sharp 0px corners */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:+918197685357"
              className="hidden xl:block font-mono text-[11px] tracking-wider text-[#7a6265] hover:text-[#4a0b17] transition-colors"
            >
              +91 8197685357
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#6b1022] text-[#f6f2e7] text-xs font-semibold tracking-[0.08em] uppercase hover:bg-[#5c0d1d] hover:shadow-[0_2px_8px_rgba(0,0,0,0.08)] active:-translate-y-[1px] transition-all duration-200 whitespace-nowrap"
            >
              <span>Start Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-[#4a0b17] border border-[#dfd6c5]"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Gold kintsugi scroll progress hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#e8dfce]">
          <div
            className="h-full bg-[#d4af37] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Mobile menu (z-200 overlay) */}
      <div
        className={`fixed inset-0 z-[200] bg-[#f6f2e7] flex flex-col overflow-y-auto transition-opacity duration-200 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ paddingTop: "80px" }}
      >
        <div className="border-t border-[#dfd6c5] flex flex-col">
          {navLinks.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`border-b border-[#dfd6c5] px-6 py-5 font-display text-3xl transition-all duration-300 flex items-center justify-between ${
                pathname === link.href
                  ? "text-[#6b1022] bg-[#e8dfce]/50"
                  : "text-[#4a0b17] hover:text-[#6b1022]"
              } ${
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: open ? `${i * 80}ms` : "0ms" }}
            >
              <span>{link.name}</span>
              <span className="font-mono text-xs text-[#7a6265]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-auto p-6 border-t border-[#dfd6c5]">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 text-xs tracking-[0.1em] uppercase bg-[#6b1022] text-[#f6f2e7] py-3.5 font-semibold"
          >
            <span>Start Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
