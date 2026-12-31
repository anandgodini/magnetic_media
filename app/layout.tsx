import React from "react";
import type { Metadata, Viewport } from "next";
import { GsapScrollAnimations } from "@/components/gsap-scroll-animations";
import "./globals.css";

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
    "Out of Homes Billboards",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <GsapScrollAnimations />
        {children}
      </body>
    </html>
  );
}
