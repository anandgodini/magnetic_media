import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  code: string;
  title: string;
  italicTitle: string;
  subtitle: string;
}

export function PageHeader({
  code,
  title,
  italicTitle,
  subtitle,
}: PageHeaderProps) {
  return (
    <section className="pt-32 pb-14 md:pt-36 md:pb-16 bg-[#6b1022] crackle-surface relative overflow-hidden border-b border-[#3f0916]">
      <svg
        aria-hidden="true"
        data-gsap="parallax"
        data-gsap-speed="18"
        viewBox="0 0 1200 320"
        fill="none"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-35 will-change-transform"
        preserveAspectRatio="none"
      >
        <path
          d="M0 95 L290 125 L520 65 L830 175 L1200 130"
          stroke="#D4AF37"
          strokeWidth="1.1"
        />
      </svg>

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#e8dfce]/80 hover:text-[#d4af37] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#d4af37] mb-3 block">
              {code}
            </span>
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.98] text-[#f6f2e7]">
              {title}{" "}
              <span className="font-display-italic text-[#d8a39d]">
                {italicTitle}
              </span>
            </h1>
          </div>
          <p className="text-base md:text-lg text-[#e8dfce]/90 leading-[1.6] max-w-[72ch]">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
