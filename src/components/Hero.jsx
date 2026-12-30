import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Section 1: Hero (Eagerly loaded for fast LCP)
 *
 * TO REPLACE MEDIA:
 * - Poster: Swap with your own compressed .webp/.avif (e.g. '/assets/hero-poster.webp')
 * - Video:  Swap with a short muted loop (<1.5MB, 5-8s) in /public/assets/
 */
const HERO_POSTER =
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1600&q=75";

const HERO_VIDEO =
  "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-woman-wearing-jewelry-42514-large.mp4";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const videoRef = useRef(null);
  const headlineRef = useRef(null);
  const turbulenceRef = useRef(null);
  const displacementRef = useRef(null);

  const [videoReady, setVideoReady] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play background video gracefully
  useEffect(() => {
    if (reducedMotion || !HERO_VIDEO || !videoRef.current) return;
    videoRef.current.play().catch(() => {});
  }, [reducedMotion]);

  // Animate liquid water ripple smoothly ONLY while hovering DIAM
  useEffect(() => {
    if (reducedMotion || !isHovered) return;

    let rafId = 0;
    let t = 0;

    const animate = () => {
      t += 0.018;
      if (turbulenceRef.current) {
        const freqX = 0.014 + Math.sin(t * 1.1) * 0.005;
        const freqY = 0.032 + Math.cos(t * 0.9) * 0.008;
        turbulenceRef.current.setAttribute(
          "baseFrequency",
          `${freqX.toFixed(4)} ${freqY.toFixed(4)}`,
        );
      }
      if (displacementRef.current) {
        const scale = 12 + Math.sin(t * 1.6) * 5;
        displacementRef.current.setAttribute("scale", scale.toFixed(2));
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered, reducedMotion]);

  const handleMouseMove = (e) => {
    if (reducedMotion || !headlineRef.current) return;
    const rect = headlineRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    headlineRef.current.style.backgroundPosition = `${100 - x}% 0`;
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      className="relative flex min-h-svh w-full flex-col justify-end overflow-hidden bg-ink text-warm"
    >
      {/* Hidden SVG Liquid Water Displacement Filter */}
      <svg aria-hidden="true" className="pointer-events-none fixed h-0 w-0">
        <defs>
          <filter
            id="water-ripple"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.015 0.035"
              numOctaves="2"
              seed="3"
              result="noise"
            />
            <feDisplacementMap
              ref={displacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Background Media + Fluffy Atmospheric Layer */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-ink">
        <img
          src={HERO_POSTER}
          alt=""
          width="1600"
          height="900"
          fetchPriority="high"
          decoding="sync"
          className="h-full w-full object-cover opacity-20 mix-blend-luminosity"
        />

        {!reducedMotion && HERO_VIDEO && (
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_POSTER}
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 h-full w-full object-cover mix-blend-screen transition-opacity duration-1000 ${
              videoReady ? "opacity-25" : "opacity-0"
            }`}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        )}

        {/* Fluffy drifting atmospheric clouds */}
        <div
          aria-hidden="true"
          className="fluff-blob absolute -left-24 -top-24 h-[58vw] w-[58vw] max-h-[680px] max-w-[680px] rounded-full opacity-25 blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, #EDEAE4 0%, rgba(237,234,228,0.18) 55%, transparent 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="fluff-blob-delayed absolute -bottom-28 right-[-10%] h-[52vw] w-[52vw] max-h-[620px] max-w-[620px] rounded-full opacity-20 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, #D9FF36 0%, rgba(217,255,54,0.14) 50%, transparent 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="fluff-blob absolute left-1/3 top-1/4 h-[40vw] w-[40vw] max-h-[500px] max-w-[500px] rounded-full opacity-15 blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, #FFFFFF 0%, rgba(237,234,228,0.12) 55%, transparent 75%)",
          }}
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-ink/60"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 text-xs font-medium tracking-[0.2em] uppercase text-warm/75">
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span>Ethically Sourced Fine Diamonds</span>
          </div>
        </div>

        <h1
          ref={headlineRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseMove={handleMouseMove}
          className="display-xl diam-water-text w-fit cursor-pointer select-none"
        >
          DIAM
        </h1>

        <div className="mt-6 flex flex-col items-start justify-between gap-6 border-t border-warm/15 pt-6 sm:flex-row sm:items-end">
          <p className="max-w-md text-sm leading-relaxed text-warm/80 md:text-base">
            Architectural jewellery cut with micron-level precision. Designed
            for permanence, crafted without compromise.
          </p>

          <a
            href="#collections"
            className="inline-flex items-center gap-3 bg-accent px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-ink transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explore Collections</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
