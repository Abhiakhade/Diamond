import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

const STATEMENT =
  "Every Diam stone is ethically traced, precision cut by master artisans, and set in recycled platinum to outlast trends.";

export default function IntroStatement() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const wordRefs = useRef([]);
  const words = STATEMENT.split(" ");

  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const windowH = window.innerHeight;
      // Progress from 0 (section enters bottom) to 1 (section reaches top third)
      const total = windowH * 0.85;
      const current = windowH * 0.85 - rect.top;
      const progress = Math.min(1, Math.max(0, current / total));

      const totalWords = wordRefs.current.length;
      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        const wordStart = idx / totalWords;
        const wordEnd = (idx + 1) / totalWords;
        const local = Math.min(
          1,
          Math.max(0, (progress - wordStart) / (wordEnd - wordStart)),
        );
        // Smooth opacity transition from 0.16 to 1
        el.style.opacity = String(0.16 + local * 0.84);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-label="Our Philosophy"
      className="border-b border-ink/15 bg-warm px-5 py-24 text-ink md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="mb-8 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-ink/60">
          <span className="inline-block h-1.5 w-6 bg-ink" aria-hidden="true" />
          <span>01 — Philosophy</span>
        </p>

        <h2 className="font-display text-[clamp(2rem,5.4vw,5.25rem)] leading-[1.06] tracking-tight uppercase">
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              className="mr-[0.22em] inline-block transition-opacity duration-150 will-change-[opacity]"
              style={{ opacity: reducedMotion ? 1 : 0.16 }}
            >
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
