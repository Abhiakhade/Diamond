import { CRAFTSMANSHIP_STEPS } from "../data/content";
import { useHorizontalScroll } from "../hooks/useHorizontalScroll";
import { useReducedMotion } from "../hooks/useReducedMotion";

export default function Craftsmanship() {
  const reducedMotion = useReducedMotion();
  const { wrapperRef, trackRef, progressRef } =
    useHorizontalScroll(reducedMotion);

  return (
    <section
      id="craftsmanship"
      ref={wrapperRef}
      aria-label="Craftsmanship Process"
      className={`relative border-b border-ink/15 bg-warm text-ink ${
        reducedMotion ? "py-20" : "md:h-[240vh]"
      }`}
    >
      <div
        className={`flex w-full flex-col justify-between overflow-hidden px-5 py-16 md:px-10 md:py-14 ${
          reducedMotion ? "" : "md:sticky md:top-0 md:h-screen"
        }`}
      >
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 md:mb-0 md:flex-row md:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-ink/60">
              <span
                className="inline-block h-1.5 w-6 bg-ink"
                aria-hidden="true"
              />
              <span>06 — Process</span>
            </p>
            <h2 className="display-lg">Crafted In Four Acts</h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ink/70 md:text-right md:text-sm">
            From conflict-free rough stone to certified heirloom, tracked at
            every stage.
          </p>
        </div>

        {/* Horizontal Timeline Track (desktop) / Vertical Stack (mobile) */}
        <div
          ref={trackRef}
          className={
            reducedMotion
              ? "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
              : "flex flex-col gap-6 md:flex-row md:items-stretch will-change-transform"
          }
        >
          {CRAFTSMANSHIP_STEPS.map((item, idx) => (
            <article
              key={item.step}
              className={`flex flex-col justify-between border border-ink/15 bg-warm p-6 transition-colors hover:border-ink md:p-8 ${
                reducedMotion
                  ? "w-full"
                  : "w-full shrink-0 md:w-[42vw] lg:w-[32vw]"
              }`}
            >
              <div>
                <div className="mb-8 flex items-center justify-between border-b border-ink/15 pb-4">
                  <span className="font-display text-5xl tracking-tight text-ink md:text-6xl">
                    {item.step}
                  </span>
                  <span
                    className={`h-3 w-3 ${
                      idx === 0
                        ? "bg-accent border border-ink"
                        : "border border-ink/40"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-display text-2xl tracking-wide uppercase md:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-ink/75 md:text-base">
                  {item.description}
                </p>
              </div>

              <div className="mt-10 flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase text-ink/50">
                <span>Stage {item.step}</span>
                <span>—</span>
                <span>04</span>
              </div>
            </article>
          ))}
        </div>

        {/* Minimal Desktop Timeline Progress Bar */}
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
