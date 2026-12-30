const TICKER_ITEMS = [
  "GIA & IGI Certified",
  "Conflict-Free Sourcing",
  "Recycled 950 Platinum & 18K Gold",
  "2.417 Optical Refraction",
  "Bespoke Private Commissions",
  "Lifetime Ultrasonic Care",
];

const METRICS = [
  {
    id: "01",
    label: "Refractive Index",
    value: "2.417",
    note: "Diamond optical standard",
  },
  {
    id: "02",
    label: "Recycled Metals",
    value: "100%",
    note: "PT950 & solid 18K gold",
  },
  {
    id: "03",
    label: "Inspection Zoom",
    value: "40×",
    note: "Microscope setting check",
  },
  {
    id: "04",
    label: "Bespoke Lead Time",
    value: "3–5 Wks",
    note: "Custom commissions",
  },
];

export default function MetricsTicker() {
  return (
    <section
      aria-label="Standards and Metrics"
      className="overflow-hidden border-b border-warm/15 bg-ink text-warm"
    >
      {/* Infinite Acid-Lime Marquee Strip */}
      <div className="relative overflow-hidden border-b border-warm/15 bg-accent py-3.5 text-ink">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-accent to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-accent to-transparent"
        />

        <div className="marquee-track">
          {/* Primary readable copy */}
          <ul className="flex shrink-0 items-center">
            {TICKER_ITEMS.map((text) => (
              <li
                key={text}
                className="mx-7 flex items-center gap-6 whitespace-nowrap text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <span>{text}</span>
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 bg-ink"
                />
              </li>
            ))}
          </ul>

          {/* Duplicate copy hidden from screen readers for seamless loop */}
          <ul aria-hidden="true" className="flex shrink-0 items-center">
            {TICKER_ITEMS.map((text) => (
              <li
                key={`dup-${text}`}
                className="mx-7 flex items-center gap-6 whitespace-nowrap text-xs font-semibold tracking-[0.2em] uppercase"
              >
                <span>{text}</span>
                <span className="inline-block h-1.5 w-1.5 bg-ink" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Architectural 2x2 (Mobile) / 4x1 (Desktop) Metrics Grid */}
      <dl className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-4">
        {METRICS.map((item, idx) => (
          <div
            key={item.id}
            className={`relative flex flex-col justify-between px-5 py-9 md:px-10 md:py-14 ${
              idx % 2 === 0 ? "border-r border-warm/15" : ""
            } ${idx === 1 ? "md:border-r md:border-warm/15" : ""} ${
              idx < 2 ? "border-b border-warm/15 md:border-b-0" : ""
            }`}
          >
            {/* Top Label + Index */}
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[11px] font-medium tracking-[0.2em] uppercase text-warm/55">
                {item.label}
              </dt>
              <span className="text-[10px] font-medium tracking-widest text-accent/80">
                {item.id}
              </span>
            </div>

            {/* Big Display Metric */}
            <dd className="mt-4 font-display text-4xl leading-none tracking-tight text-warm tabular-nums md:text-6xl">
              {item.value}
            </dd>

            {/* Note */}
            <p className="mt-3 border-t border-warm/10 pt-3 text-xs text-warm/65">
              {item.note}
            </p>
          </div>
        ))}
      </dl>
    </section>
  );
}
