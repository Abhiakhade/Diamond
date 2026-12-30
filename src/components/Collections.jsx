import { COLLECTIONS } from "../data/content";
import { useHorizontalScroll } from "../hooks/useHorizontalScroll";
import { useReducedMotion } from "../hooks/useReducedMotion";
import PixelImage from "./PixelImage";

export default function Collections() {
  const reducedMotion = useReducedMotion();
  const { wrapperRef, trackRef, progressRef } =
    useHorizontalScroll(reducedMotion);

  const totalCount = String(COLLECTIONS.length).padStart(2, "0");

  return (
    <section
      id="collections"
      aria-label="Collections"
      ref={wrapperRef}
      className={`relative border-b border-ink/15 bg-warm text-ink ${
        reducedMotion ? "py-20" : "md:h-[400vh]"
      }`}
    >
      <div
        className={`flex w-full flex-col justify-between overflow-hidden px-5 py-16 md:px-10 md:py-12 ${
          reducedMotion ? "" : "md:sticky md:top-0 md:h-screen"
        }`}
      >
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 md:mb-0 md:flex-row md:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-ink/60">
              <span
                className="inline-block h-1.5 w-6 bg-ink"
                aria-hidden="true"
              />
              <span>02 — Collections</span>
              <span className="text-ink/40">/ {totalCount} Pieces</span>
            </p>
            <h2 className="display-lg">Signature Forms</h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ink/70 md:text-right md:text-sm">
            {COLLECTIONS.length} core silhouettes. Scroll horizontally to move
            through the full archive.
          </p>
        </div>

        {/* Horizontal Track (desktop) / Swipe row (mobile) / Grid (reduced motion) */}
        <div
          ref={trackRef}
          className={
            reducedMotion
              ? "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
              : "flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:overflow-visible md:pb-0 will-change-transform"
          }
        >
          {COLLECTIONS.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col border border-ink/15 bg-warm ${
                reducedMotion
                  ? "w-full"
                  : "w-[82vw] shrink-0 snap-start sm:w-[46vw] md:w-[32vw] lg:w-[27vw]"
              }`}
            >
              {/* Image with Pixel Reveal (no hover effects) */}
              <div className="relative overflow-hidden border-b border-ink/15">
                <PixelImage
                  src={item.image}
                  alt={`${item.name} diamond jewellery collection`}
                  width={item.width}
                  height={item.height}
                  gridSize={6}
                />
                <span className="absolute left-3 top-3 bg-ink px-2.5 py-1 text-[11px] font-medium tracking-widest text-warm">
                  {item.number}
                </span>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-2xl tracking-wide uppercase md:text-3xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/75">
                    {item.description}
                  </p>
                  {item.spec && (
                    <p className="mt-3 text-[11px] font-medium tracking-[0.14em] uppercase text-ink/55">
                      {item.spec}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                  <a
                    href="#appointment"
                    className="inline-flex items-center gap-2 bg-accent px-3 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-ink"
                  >
                    <span>Inquire</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <span className="text-[11px] tracking-widest text-ink/45">
                    {item.number} / {totalCount}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Minimal Desktop Scroll Progress Bar */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="mt-4 hidden h-[2px] w-full overflow-hidden bg-ink/15 md:block"
          >
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-ink will-change-transform"
            />
          </div>
        )}
      </div>
    </section>
  );
}
