import { useState } from "react";
import { TESTIMONIALS } from "../data/content";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section
      id="testimonials"
      aria-label="Client Testimonials"
      className="border-b border-warm/15 bg-ink px-5 py-20 text-warm md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header + Controls */}
        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-warm/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-warm/60">
              <span
                className="inline-block h-1.5 w-6 bg-accent"
                aria-hidden="true"
              />
              <span>07 — Client Notes</span>
            </p>
            <h2 className="display-lg">Worn Daily</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="border border-warm/30 px-4 py-2.5 text-xs font-medium tracking-widest uppercase transition-colors hover:border-accent hover:bg-accent hover:text-ink"
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="border border-warm/30 px-4 py-2.5 text-xs font-medium tracking-widest uppercase transition-colors hover:border-accent hover:bg-accent hover:text-ink"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Smooth Sliding Track */}
        <div className="overflow-hidden border border-warm/15">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
          >
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex w-full shrink-0 flex-col justify-between p-8 md:p-14"
              >
                <blockquote className="font-display text-[clamp(1.65rem,4vw,3.5rem)] leading-[1.1] tracking-tight uppercase text-warm">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-10 flex items-center justify-between border-t border-warm/15 pt-5 text-xs tracking-[0.18em] uppercase text-warm/70">
                  <span className="text-warm">{item.author}</span>
                  <span>{item.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-6 flex items-center gap-2"
          role="tablist"
          aria-label="Choose testimonial"
        >
          {TESTIMONIALS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active === idx}
              aria-label={`Show quote from ${item.author}`}
              onClick={() => setActive(idx)}
              className={`h-2 transition-all ${
                active === idx
                  ? "w-10 bg-accent"
                  : "w-4 bg-warm/30 hover:bg-warm/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
