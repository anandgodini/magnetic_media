"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  pulseOffset: number;
  type: "node" | "relay" | "hub";
}

const RED = "246,242,231";
const CRIMSON = "226,182,176";
const SILVER = "232,223,206";
const SILVER_DARK = "216,163,157";

export function MagneticFieldCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0;
    let H = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const init = () => {
      const count = Math.max(44, Math.floor((W * H) / 4800));
      particles = Array.from({ length: count }, () => {
        const roll = Math.random();
        const type: Particle["type"] =
          roll < 0.09 ? "hub" : roll < 0.3 ? "relay" : "node";
        return {
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * (type === "hub" ? 0.16 : 0.42),
          vy: (Math.random() - 0.5) * (type === "hub" ? 0.16 : 0.42),
          radius: type === "hub" ? 6 : type === "relay" ? 3.8 : 2.3,
          baseAlpha:
            type === "hub"
              ? 0.95
              : type === "relay"
              ? 0.82
              : 0.5 + Math.random() * 0.35,
          pulseOffset: Math.random() * Math.PI * 2,
          type,
        };
      });
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 && mouse.x <= W && mouse.y >= 0 && mouse.y <= H;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      t += 0.015;

      /* Subtle magnetic field rings around cursor */
      if (mouse.active) {
        const ringGrad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          4,
          mouse.x,
          mouse.y,
          170
        );
        ringGrad.addColorStop(0, `rgba(${RED},0.16)`);
        ringGrad.addColorStop(0.5, `rgba(${RED},0.05)`);
        ringGrad.addColorStop(1, `rgba(${RED},0)`);
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 170, 0, Math.PI * 2);
        ctx.fillStyle = ringGrad;
        ctx.fill();
      }

      /* Edges & signal pulses */
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = a.type === "hub" || b.type === "hub" ? 230 : 145;

          if (dist < maxDist) {
            const t01 = 1 - dist / maxDist;
            const isHot = a.type !== "node" || b.type !== "node";
            const alpha = isHot ? t01 * 0.45 : t01 * 0.28;
            const color = isHot ? RED : SILVER;
            const width = isHot ? 1.0 : 0.65;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${color},${alpha})`;
            ctx.lineWidth = width;
            ctx.stroke();

            if (isHot && dist < maxDist * 0.82) {
              const phase = (t * 0.65 + i * 0.37 + j * 0.19) % 1;
              const px = a.x + (b.x - a.x) * phase;
              const py = a.y + (b.y - a.y) * phase;
              ctx.beginPath();
              ctx.arc(px, py, 2, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${CRIMSON},0.92)`;
              ctx.fill();
            }
          }
        }
      }

      /* Nodes with subtle magnetic pull */
      for (const p of particles) {
        if (mouse.active) {
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - p.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < 220 && mdist > 18) {
            const force = ((220 - mdist) / 220) * 0.025;
            p.vx += (mdx / mdist) * force;
            p.vy += (mdy / mdist) * force;
          }
        }

        // Dampen velocity slightly so nodes stay smooth
        p.vx *= 0.992;
        p.vy *= 0.992;
        if (Math.abs(p.vx) < 0.08 && Math.abs(p.vy) < 0.08) {
          p.vx += (Math.random() - 0.5) * 0.04;
          p.vy += (Math.random() - 0.5) * 0.04;
        }

        p.x += p.vx;
        if (p.x < -12) p.x = W + 12;
        if (p.x > W + 12) p.x = -12;
        p.y += p.vy;
        if (p.y < -12) p.y = H + 12;
        if (p.y > H + 12) p.y = -12;

        const pulse = 0.72 + 0.28 * Math.sin(t * 1.7 + p.pulseOffset);
        const r = p.radius * pulse;
        const alpha = p.baseAlpha * pulse;

        if (p.type === "hub") {
          const grd = ctx.createRadialGradient(p.x, p.y, r, p.x, p.y, r + 22);
          grd.addColorStop(0, `rgba(${RED},0.28)`);
          grd.addColorStop(1, `rgba(${RED},0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 22, 0, Math.PI * 2);
          ctx.fillStyle = grd;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 8, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${SILVER_DARK},${alpha * 0.65})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${RED},${alpha})`;
          ctx.fill();
        } else if (p.type === "relay") {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r + 5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${SILVER_DARK},${alpha * 0.5})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${RED},${alpha})`;
          ctx.fill();
        } else {
          const isSilver = Math.sin(p.pulseOffset * 3.7) > 0.45;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = isSilver
            ? `rgba(${SILVER_DARK},${alpha * 0.72})`
            : `rgba(${RED},${alpha * 0.85})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}
