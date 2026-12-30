import { useEffect, useState } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Loader({ onFinish }) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      onFinish?.();
      return;
    }

    let rafId = 0;
    const duration = 950; // Fast & crisp so Lighthouse/LCP isn't stalled
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        setTimeout(() => onFinish?.(), 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, onFinish]);

  if (reducedMotion) return null;

  return (
    <div
      role="status"
      aria-label="Loading Diam"
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-ink px-5 py-8 text-warm transition-opacity duration-400 ease-out md:px-10 ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-medium tracking-[0.2em] uppercase text-warm/60">
        <span className="flex items-center gap-2.5">
          <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
          <span>DIAM ATELIER</span>
        </span>
        <span className="tabular-nums">
          {String(progress).padStart(3, "0")}%
        </span>
      </div>

      {/* Center Display Mark */}
      <div className="mx-auto text-center">
        <p className="font-display text-[clamp(3.5rem,14vw,11rem)] leading-none tracking-tight uppercase text-warm">
          DIAM
        </p>
      </div>

      {/* Bottom Accent Progress Line */}
      <div className="w-full">
        <div className="h-[2px] w-full overflow-hidden bg-warm/15">
          <div
            className="h-full origin-left bg-accent transition-transform duration-75 will-change-transform"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
}
