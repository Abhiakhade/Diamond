import { useEffect, useRef, useState } from "react";
import { GALLERY_ITEMS } from "../data/content";
import { useReducedMotion } from "../hooks/useReducedMotion";
import PixelImage from "./PixelImage";

export default function Gallery() {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? GALLERY_ITEMS[activeIndex] : null;

  // Scroll vertical -> move track from LEFT TO RIGHT (starts shifted left, moves to 0)
  useEffect(() => {
    if (reducedMotion) return;
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    let rafId = 0;

    const update = () => {
      const isDesktop = window.innerWidth >= 768;
      if (!isDesktop) {
        track.style.transform = "translate3d(0, 0, 0)";
        return;
      }

      const rect = wrapper.getBoundingClientRect();
      const scrollable = wrapper.offsetHeight - window.innerHeight;
      const maxTranslate = Math.max(
        0,
        track.scrollWidth - window.innerWidth + 80,
      );

      const rawProgress = scrollable > 0 ? -rect.top / scrollable : 0;
      const progress = Math.min(1, Math.max(0, rawProgress));

      // Starts at -maxTranslate (left) and travels to 0 (right)
      const x = -maxTranslate + progress * maxTranslate;
      track.style.transform = `translate3d(${x}px, 0, 0)`;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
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

  // Lightbox keyboard navigation
  const close = () => setActiveIndex(null);
  const next = () =>
    setActiveIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_ITEMS.length,
    );
  const prev = () =>
    setActiveIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <section
      id="gallery"
      ref={wrapperRef}
      aria-label="Photo Gallery"
      className={`relative border-b border-ink/15 bg-warm text-ink ${
        reducedMotion ? "py-20" : "md:h-[280vh]"
      }`}
    >
      <div
        className={`flex w-full flex-col justify-between overflow-hidden px-5 py-16 md:px-10 md:py-12 ${
          reducedMotion ? "" : "md:sticky md:top-0 md:h-screen"
        }`}
      >
        {/* Minimal Editorial Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 md:mb-0 md:flex-row md:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-ink/60">
              <span
                className="inline-block h-1.5 w-6 bg-ink"
                aria-hidden="true"
              />
              <span>05 — Visual Archive</span>
            </p>
            <h2 className="display-lg">Gallery</h2>
          </div>

          <p className="text-xs tracking-[0.18em] uppercase text-ink/60">
            Scroll ↓ to glide left → right · Click any photo to expand
          </p>
        </div>

        {/* Borderless Left-to-Right Editorial Filmstrip (no cards, no hover effects) */}
        <div
          ref={trackRef}
          className={
            reducedMotion
              ? "grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3"
              : "flex snap-x snap-mandatory items-end gap-8 overflow-x-auto pb-4 md:gap-12 md:overflow-visible md:pb-0 will-change-transform"
          }
        >
          {GALLERY_ITEMS.map((item, idx) => {
            // Alternating editorial proportions so it feels like a gallery wall, not a card grid
            const isTall = idx % 2 === 0;
            const widthClass = reducedMotion
              ? "w-full"
              : isTall
                ? "w-[78vw] shrink-0 snap-start sm:w-[44vw] md:w-[28vw] lg:w-[24vw]"
                : "w-[72vw] shrink-0 snap-start sm:w-[40vw] md:w-[34vw] lg:w-[30vw]";

            return (
              <figure key={item.id} className={widthClass}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open ${item.alt}`}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <PixelImage
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={isTall ? item.height : 700}
                    gridSize={4}
                  />
                </button>

                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-xs">
                  <span className="text-ink/80">{item.alt}</span>
                  <span className="shrink-0 font-medium tracking-widest text-ink/45">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            );
          })}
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

      {/* Keyboard-Accessible Lightbox */}
      {isOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 md:p-10"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col bg-ink text-warm"
          >
            <div className="flex items-center justify-between border-b border-warm/15 px-4 py-3 text-xs tracking-widest uppercase">
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(GALLERY_ITEMS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="border border-warm/30 px-3 py-1 transition-colors focus-visible:outline-accent"
              >
                Close (Esc)
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-warm/15 px-4 py-3 text-xs">
              <p className="text-warm/80">{activeItem.alt}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous image"
                  className="border border-warm/30 px-3 py-1.5 uppercase tracking-wider"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next image"
                  className="border border-warm/30 px-3 py-1.5 uppercase tracking-wider"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
