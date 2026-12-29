"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GsapScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero scroll-linked parallax & subtle editorial depth
      const hero = document.querySelector<HTMLElement>("[data-gsap='hero']");
      if (hero) {
        const heroBg = hero.querySelector<HTMLElement>("[data-gsap='hero-bg']");
        const heroContent = hero.querySelector<HTMLElement>(
          "[data-gsap='hero-content']"
        );
        const heroSwiper = hero.querySelector<HTMLElement>(
          "[data-gsap='hero-swiper']"
        );

        if (heroBg) {
          gsap.to(heroBg, {
            yPercent: 16,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }

        if (heroContent) {
          gsap.to(heroContent, {
            y: -36,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }

        if (heroSwiper) {
          gsap.to(heroSwiper, {
            y: -22,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          });
        }
      }

      // 2. Single editorial vertical reveals
      gsap.utils.toArray<HTMLElement>("[data-gsap='reveal']").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      // 3. Staggered card / list reveals
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='stagger']")
        .forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-gsap-item]");
          if (!items.length) return;

          gsap.fromTo(
            items,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: group,
                start: "top 84%",
                once: true,
              },
            }
          );
        });

      // 4. Image frame settle reveal
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='scale-reveal']")
        .forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 1.05, y: 24, opacity: 0 },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

      // 5. Kintsugi gold hairline draw on scroll
      gsap.utils.toArray<HTMLElement>("[data-gsap='line']").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.95,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 6. Subtle scrubbed parallax (kintsugi seams, footer watermark, etc.)
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='parallax']")
        .forEach((el) => {
          const speed = Number(el.dataset.gsapSpeed ?? "14");
          gsap.fromTo(
            el,
            { yPercent: -speed / 2 },
            {
              yPercent: speed / 2,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("section, footer") ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.8,
              },
            }
          );
        });

      // 7. Scrubbed horizontal drift (e.g. giant footer brand watermark)
      gsap.utils
        .toArray<HTMLElement>("[data-gsap='watermark']")
        .forEach((el) => {
          gsap.fromTo(
            el,
            { xPercent: -4, opacity: 0.04 },
            {
              xPercent: 4,
              opacity: 0.1,
              ease: "none",
              scrollTrigger: {
                trigger: el.closest("footer") ?? el,
                start: "top bottom",
                end: "bottom bottom",
                scrub: 0.8,
              },
            }
          );
        });

      // Refresh after paint so layout shifts/fonts don't offset trigger points
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => {
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

