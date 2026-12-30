import { useEffect, useRef } from "react";

export function useHorizontalScroll(disabled = false) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (disabled) return;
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
        track.scrollWidth - window.innerWidth + 64,
      );

      const rawProgress = scrollable > 0 ? -rect.top / scrollable : 0;
      const progress = Math.min(1, Math.max(0, rawProgress));

      track.style.transform = `translate3d(${-progress * maxTranslate}px, 0, 0)`;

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
  }, [disabled]);

  return { wrapperRef, trackRef, progressRef };
}
