import { useEffect, useRef, useState } from "react";
import { useInView } from "../hooks/useInView";
import { useReducedMotion } from "../hooks/useReducedMotion";

const VIDEO_POSTER =
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1600&q=80";

// Replace with your own compressed .mp4/.webm in /public/assets/ for production
const VIDEO_SRC =
  "https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-woman-wearing-jewelry-42514-large.mp4";

export default function VideoShowcase() {
  const reducedMotion = useReducedMotion();
  const { ref, isInView } = useInView({ threshold: 0.1, rootMargin: "250px" });

  const videoRef = useRef(null);
  const progressBarRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLocked, setIsLocked] = useState(false); // True when user explicitly clicks Play
  const [hasLoaded, setHasLoaded] = useState(false);

  // Lazy-load video source only once the section approaches viewport
  useEffect(() => {
    if (!isInView || !videoRef.current || hasLoaded) return;
    videoRef.current.load();
    setHasLoaded(true);
  }, [isInView, hasLoaded]);

  // Safe play helper (avoids AbortError if user hovers in/out rapidly)
  const safePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Silently ignore AbortError / autoplay block
        });
    }
  };

  const safePause = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
  };

  // Hover to auto-start, leave to pause (unless user clicked to lock playback)
  const handleMouseEnter = () => {
    if (reducedMotion || isLocked) return;
    safePlay();
  };

  const handleMouseLeave = () => {
    if (isLocked) return;
    safePause();
  };

  // Click / Tap toggles locked playback
  const togglePlayback = () => {
    if (isPlaying && isLocked) {
      setIsLocked(false);
      safePause();
    } else {
      setIsLocked(true);
      safePlay();
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  // GPU-composited progress bar update (zero React re-renders)
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !progressBarRef.current || !video.duration) return;
    const progress = video.currentTime / video.duration;
    progressBarRef.current.style.transform = `scaleX(${progress})`;
  };

  return (
    <section
      id="video-showcase"
      ref={ref}
      aria-label="Atelier Film Showcase"
      className="border-b border-warm/15 bg-ink text-warm"
    >
      {/* Header */}
      <div className="mx-auto max-w-[1600px] px-5 pt-16 md:px-10 md:pt-24">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-warm/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-warm/60">
              <span
                className="inline-block h-1.5 w-6 bg-accent"
                aria-hidden="true"
              />
              <span>04 — Atelier Film</span>
            </p>
            <h2 className="display-lg">Inside The Cut</h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden text-[11px] tracking-[0.18em] uppercase text-warm/50 sm:inline-block">
              Hover to preview
            </span>
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={
                isPlaying && isLocked
                  ? "Pause atelier film"
                  : "Play atelier film"
              }
              className="inline-flex items-center gap-3 bg-accent px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-ink transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>
                {isPlaying && isLocked
                  ? "Pause"
                  : isPlaying
                    ? "Playing"
                    : "Play Film"}
              </span>
              <span aria-hidden="true">{isPlaying ? "❚❚" : "▶"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Full-Width Video Frame */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={togglePlayback}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            togglePlayback();
          }
        }}
        aria-label={isPlaying ? "Pause atelier film" : "Play atelier film"}
        className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden bg-ink"
      >
        {/* High-contrast poster */}
        <img
          src={VIDEO_POSTER}
          alt="Preview frame of the Diam atelier craftsmanship film"
          width="1600"
          height="900"
          loading="lazy"
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            isPlaying
              ? "scale-105 opacity-0"
              : "scale-100 opacity-100 group-hover:scale-[1.03]"
          }`}
        />

        {/* Lazy-loaded Video */}
        {isInView && (
          <video
            ref={videoRef}
            muted={isMuted}
            loop
            playsInline
            preload="none"
            poster={VIDEO_POSTER}
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              isPlaying ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        )}

        {/* Subtle Dark Vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/25 transition-opacity duration-500 ${
            isPlaying ? "opacity-60" : "opacity-90"
          }`}
        />

        {/* Center Play Cue (fades out cleanly while playing) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300 ${
            isPlaying ? "scale-90 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <span className="flex h-16 w-16 items-center justify-center border border-warm/60 bg-ink/70 text-lg text-accent backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-accent md:h-20 md:w-20">
            ▶
          </span>
        </div>

        {/* Bottom HUD Bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5 md:p-8">
          {/* Status badge */}
          <div className="flex items-center gap-2.5 bg-ink/70 px-3 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-warm backdrop-blur-sm">
            <span
              className={`inline-block h-1.5 w-1.5 rounded-full ${
                isPlaying ? "bg-accent animate-pulse" : "bg-warm/50"
              }`}
              aria-hidden="true"
            />
            <span>{isPlaying ? "Live Preview" : "Hover To Play"}</span>
          </div>

          {/* Mute / Unmute Button */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="pointer-events-auto border border-warm/30 bg-ink/70 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-warm backdrop-blur-sm transition-colors hover:border-accent hover:bg-accent hover:text-ink"
          >
            {isMuted ? "Muted" : "Sound On"}
          </button>
        </div>

        {/* Live Video Progress Bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[3px] w-full bg-warm/15"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-accent will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
