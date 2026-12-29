import React from "react";
import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import { GsapScrollAnimations } from "@/components/gsap-scroll-animations";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Magnetic Media Group — Advertising • Events • Branding",
  description:
    "We make brands impossible to miss. Integrated OOH & DOOH advertising, print media, digital marketing, website development, site branding, and corporate events headquartered in Bengaluru.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  keywords: [
    "Magnetic Media Group",
    "OOH Advertising Bengaluru",
    "DOOH Advertising",
    "Outdoor Billboards",
    "Real Estate Site Branding",
    "Corporate Events India",
    "Digital Marketing Agency Bengaluru",
    "Print & Newspaper Advertising",
  ],
};

export const viewport: Viewport = {
  themeColor: "#6b1022",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorantGaramond.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <GsapScrollAnimations />
        {children}
      </body>
    </html>
  );
}
