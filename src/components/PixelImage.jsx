import { useMemo } from "react";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Lightweight CSS pixel-block reveal image.
 * REPLACE `src` with real .webp/.avif assets and pass `srcSet` when ready.
 */
export default function PixelImage({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
  gridSize = 6,
  eager = false,
  overlayColor = "var(--color-warm)",
}) {
  const reducedMotion = useReducedMotion();
  const { ref, isInView } = useInView({ threshold: 0.15, rootMargin: "60px" });

  const cells = useMemo(() => {
    const total = gridSize * gridSize;
    return Array.from({ length: total }, (_, i) => ({
      id: i,
      delay: ((i * 37) % 100) * 0.004,
    }));
  }, [gridSize]);

  const revealed = eager || reducedMotion || isInView;

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-ink/5 ${className}`}
      style={{
        aspectRatio: width && height ? `${width} / ${height}` : undefined,
      }}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding={eager ? "sync" : "async"}
        fetchPriority={eager ? "high" : "auto"}
        className={`h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform ${imgClassName}`}
      />

      {!reducedMotion && !eager && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 grid ${
            revealed ? "pixel-revealed" : ""
          }`}
          style={{
            gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
            gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          }}
        >
          {cells.map((cell) => (
            <span
              key={cell.id}
              className="pixel-cell"
              style={{
                backgroundColor: overlayColor,
                transitionDelay: revealed ? `${cell.delay}s` : "0s",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
