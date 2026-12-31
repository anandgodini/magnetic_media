"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

function RedDotWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    let t = 0;

    const SPACING = 28;
    const DOT_R = 1.4;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / SPACING) + 1;
      const rows = Math.ceil(canvas.height / SPACING) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const bx = col * SPACING;
          const by = row * SPACING;
          const wave = Math.sin(col * 0.35 + row * 0.35 - t * 2.1);
          const dy = wave * 5;
          const alpha = 0.1 + Math.abs(wave) * 0.25;
          const isBlush = (row + col) % 3 === 0;

          ctx.beginPath();
          ctx.arc(bx, by + dy, DOT_R, 0, Math.PI * 2);
          ctx.fillStyle = isBlush
            ? `rgba(216,163,157,${alpha.toFixed(3)})`
            : `rgba(246,242,231,${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      t += 0.016;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

const INDUSTRY_OPTIONS = [
  "Real Estate & Infrastructure",
  "Education & Institutions",
  "Automobiles & Mobility",
  "Jewellery & Lifestyle",
  "Retail, FMCG & Consumer Brands",
  "Corporate & Institutional Brands",
  "Other Industry",
];

const SERVICE_OPTIONS = [
  "Out of Homes Advertising (OOH & DOOH)",
  "Print & Newspaper Advertising",
  "Digital Marketing & Brand Growth",
  "Website Development & Digital Presence",
  "Site Branding & On-Ground Branding",
  "Corporate Events & Brand Experiences",
  "Complete Integrated Brand Campaign",
];

export function ContactSection() {
  const [vis, setVis] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    industry: INDUSTRY_OPTIONS[0],
    service: SERVICE_OPTIONS[0],
    requirement: "",
  });

  const ref = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Magnetic Media Group,\nName: ${form.name || "-"}\nCompany: ${form.company || "-"}\nIndustry: ${form.industry}\nService: ${form.service}\nRequirement: ${form.requirement || "-"}`
  );

  return (
    <section
      id="contact"
      ref={ref}
      className="relative border-t border-[#8a283a] bg-[#6b1022] overflow-hidden scroll-mt-[90px]"
    >
      <RedDotWaveCanvas />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 100%, rgba(63,9,22,0.55) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10 py-16 md:py-24 lg:py-32">
        <div
          className={`wabi-card border border-[#dfd6c5] bg-[#ffffff] relative overflow-hidden transition-all duration-[420ms] ease-out ${
            vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="kintsugi-line w-full" />
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            {/* Left Info Column */}
            <div className="lg:border-r border-b lg:border-b-0 border-[#dfd6c5] p-8 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#ffffff]">
              <div>
                <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#6b1022] mb-4 block">
                  09 / Let&apos;s Talk Business
                </span>
                <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-[#4a0b17] mb-6">
                  Your next big brand move{" "}
                  <span className="font-display-italic text-[#6b1022]">
                    starts here.
                  </span>
                </h2>

                <p className="text-base text-[#5a4245] leading-[1.6] mb-4 max-w-[72ch]">
                  Have a campaign to launch? A project to promote? A brand to
                  build? Or an event to bring to life? Let&apos;s discuss your
                  requirements and explore how Magnetic Media Group can help.
                </p>

                <p className="text-base text-[#5a4245] leading-[1.6] mb-6 max-w-[72ch]">
                  Whether you need a single advertising solution or complete
                  brand execution, we are ready to partner with you.
                </p>

                <div className="border-l-2 border-[#d4af37] pl-4 py-1 mb-8">
                  <span className="font-display text-2xl text-[#4a0b17]">
                    Let&apos;s make your brand{" "}
                    <span className="font-display-italic text-[#6b1022]">
                      magnetic.
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="wabi-btn-primary text-xs tracking-[0.08em] uppercase inline-flex items-center gap-3 mb-10"
                >
                  <span>Discuss Your Requirement</span>
                  <span>→</span>
                </button>
              </div>

              {/* Contact Details Card — Transparent Logo */}
              <div className="border-t border-[#dfd6c5] pt-8 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src="/logo.png"
                    alt="Magnetic Media Group"
                    className="h-14 w-auto object-contain block shrink-0"
                  />
                  <div>
                    <div className="font-display text-2xl text-[#4a0b17]">
                      Magnetic Media Group
                    </div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022] uppercase mt-0.5">
                      Advertising | Events | Branding
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href="mailto:business@magneticmedia.agency"
                    className="flex items-center gap-3 text-sm text-[#4d383b] hover:text-[#6b1022] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#6b1022] shrink-0" />
                    <span className="font-mono text-xs">
                      business@magneticmedia.agency
                    </span>
                  </a>

                  <a
                    href="tel:+918197685357"
                    className="flex items-center gap-3 text-sm text-[#4d383b] hover:text-[#6b1022] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#6b1022] shrink-0" />
                    <span className="font-mono text-xs">
                      Phone / WhatsApp: +91 8197685357
                    </span>
                  </a>

                  <div className="flex items-center gap-3 text-sm text-[#4d383b]">
                    <MapPin className="w-4 h-4 text-[#6b1022] shrink-0" />
                    <span className="font-mono text-xs">
                      Bengaluru, Karnataka, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Website Enquiry Form — Sharp 0px Inputs & Focus Rings */}
            <div className="p-8 sm:p-10 lg:p-12 bg-[#f6f2e7]">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#dfd6c5]">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#6b1022]">
                  WEBSITE ENQUIRY FORM
                </span>
                <span className="font-mono text-[10px] text-[#7a6265]">
                  DIRECT BRIEFING
                </span>
              </div>

              {submitted ? (
                <div className="border border-[#6b1022]/40 bg-[#ffffff] p-8 space-y-5 wabi-enter">
                  <div className="flex items-center gap-3 text-[#6b7b3a]">
                    <CheckCircle2 className="w-6 h-6" />
                    <span className="font-mono text-xs tracking-[0.2em] uppercase">
                      ENQUIRY RECEIVED
                    </span>
                  </div>
                  <h3 className="font-display text-3xl text-[#4a0b17]">
                    Thank you, {form.name || "Partner"}.
                  </h3>
                  <p className="text-base text-[#5a4245] leading-[1.6]">
                    Your requirement for{" "}
                    <span className="text-[#4a0b17] font-medium">
                      {form.service}
                    </span>{" "}
                    ({form.industry}) is ready. Reach us directly on WhatsApp or
                    Email for an instant response from our Bengaluru team.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`https://wa.me/918197685357?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wabi-btn-primary text-xs tracking-[0.08em] uppercase"
                    >
                      Send via WhatsApp →
                    </a>
                    <a
                      href={`mailto:business@magneticmedia.agency?subject=${encodeURIComponent(
                        `Brand Enquiry: ${form.service} — ${form.company || form.name}`
                      )}&body=${whatsappText}`}
                      className="wabi-btn-ghost text-xs tracking-[0.08em] uppercase"
                    >
                      Open in Email →
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs tracking-[0.08em] uppercase text-[#7a6265] hover:text-[#4a0b17] px-4 py-3"
                    >
                      Edit Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                        Name *
                      </label>
                      <input
                        ref={nameInputRef}
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] placeholder:text-[#9c8689] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                        placeholder="Brand or organisation"
                        className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] placeholder:text-[#9c8689] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] placeholder:text-[#9c8689] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+91 98XXXXXXXX"
                        className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] placeholder:text-[#9c8689] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                        Industry
                      </label>
                      <select
                        value={form.industry}
                        onChange={(e) =>
                          setForm({ ...form, industry: e.target.value })
                        }
                        className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] transition-colors"
                      >
                        {INDUSTRY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                        Service Required
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) =>
                          setForm({ ...form, service: e.target.value })
                        }
                        className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] tracking-[0.18em] text-[#5a4245] uppercase mb-2">
                      Tell Us About Your Requirement *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.requirement}
                      onChange={(e) =>
                        setForm({ ...form, requirement: e.target.value })
                      }
                      placeholder="Share your campaign goals, target locations, timeline, or event scope..."
                      className="w-full bg-[#ffffff] border border-[#dfd6c5] focus:outline-none focus:ring-2 focus:ring-[#6b1022] focus:ring-offset-2 focus:ring-offset-[#f6f2e7] px-4 py-3 text-base text-[#4a0b17] placeholder:text-[#9c8689] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full wabi-btn-primary text-xs tracking-[0.14em] uppercase flex items-center justify-center gap-3 cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <span>→</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
