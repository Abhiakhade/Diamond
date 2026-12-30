import { Component, Suspense, lazy, useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CustomCursor from "./components/CustomCursor";

// Below-the-fold sections (code-split & lazy-loaded)
const IntroStatement = lazy(() => import("./components/IntroStatement"));
const Collections = lazy(() => import("./components/Collections"));
const Diamond3DShowcase = lazy(() => import("./components/Diamond3DShowcase"));
const CutComparison = lazy(() => import("./components/CutComparison"));
const VideoShowcase = lazy(() => import("./components/VideoShowcase"));
const Gallery = lazy(() => import("./components/Gallery"));
const Craftsmanship = lazy(() => import("./components/Craftsmanship"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const AppointmentForm = lazy(() => import("./components/AppointmentForm"));
const MetricsTicker = lazy(() => import("./components/MetricsTicker"));
const FAQSection = lazy(() => import("./components/FAQSection"));
const Footer = lazy(() => import("./components/Footer"));
const Model = lazy(() => import("./components/Model"));


class SectionErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null; // Gracefully hide a failed chunk without crashing the page
    }
    return this.props.children;
  }
}

function SectionFallback({ dark = false, height = "min-h-[40vh]" }) {
  return (
    <div
      aria-hidden="true"
      className={`${height} w-full ${dark ? "bg-ink" : "bg-warm"}`}
    />
  );
}

function LazySection({ dark = false, height = "min-h-[40vh]", children }) {
  return (
    <SectionErrorBoundary>
      <Suspense fallback={<SectionFallback dark={dark} height={height} />}>
        {children}
      </Suspense>
    </SectionErrorBoundary>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-warm text-ink">
      <CustomCursor />
      {/* Splash Loader */}
      {loading && <Loader onFinish={() => setLoading(false)} />}

      {/* Keyboard accessibility skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-widest focus:text-ink"
      >
        Skip to content
      </a>

      {/* Fixed Navigation Bar */}
      <Navbar />

      {/* 01 — Hero (Eagerly loaded for fast LCP) */}
      <Hero />

      <main id="main-content">
        {/* 02 — Intro Statement (Warm) */}
        <LazySection dark height="min-h-[80vh]">
          <Model />
        </LazySection>
        
        <LazySection>
          <IntroStatement />
        </LazySection>

        {/* 03 — Collections Horizontal Scroll (Warm) */}
        <LazySection height="min-h-[80vh]">
          <Collections />
        </LazySection>

        {/* 04 — Interactive 3D Diamond Showcase (Dark) */}
        <LazySection dark height="min-h-[70vh]">
          <Diamond3DShowcase />
        </LazySection>

        {/* 05 — Signature Cut Comparison (Warm) */}
        <LazySection>
          <CutComparison />
        </LazySection>

        {/* 06 — Viewport-Gated Atelier Video (Dark) */}
        <LazySection dark height="min-h-[60vh]">
          <VideoShowcase />
        </LazySection>

        {/* 07 — Borderless Left-to-Right Gallery + Lightbox (Warm) */}
        <LazySection height="min-h-[70vh]">
          <Gallery />
        </LazySection>

        {/* 08 — 4-Step Horizontal Craftsmanship Timeline (Warm) */}
        <LazySection height="min-h-[70vh]">
          <Craftsmanship />
        </LazySection>

        {/* 09 — Smooth Sliding Testimonials (Dark) */}
        <LazySection dark>
          <Testimonials />
        </LazySection>

        {/* 10 — Validated Appointment Form (Warm) */}
        <LazySection>
          <AppointmentForm />
        </LazySection>

        {/* 11 — Metrics & Marquee Ticker (Dark + Acid-Lime Strip) */}
        <LazySection dark height="min-h-[24vh]">
          <MetricsTicker />
        </LazySection>

        {/* 12 — Frequently Asked Questions (Dark) */}
        <LazySection dark>
          <FAQSection />
        </LazySection>
      </main>

      {/* Footer (Dark) */}
      <LazySection dark height="min-h-[30vh]">
        <Footer />
      </LazySection>
    </div>
  );
}
