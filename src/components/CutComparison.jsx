import { useState } from "react";

const CUTS = [
  {
    id: "emerald",
    name: "Emerald Cut",
    facets: "57",
    ratio: "1.35 – 1.50",
    character:
      "Hall-of-mirrors step facets with sharp architectural corners and calm, broad flashes of white light.",
    bestFor: "Minimalist solitaires, bezel bands, sculptural pendants.",
    image:
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "round",
    name: "Round Brilliant",
    facets: "58",
    ratio: "1.00",
    character:
      "Engineered for maximum light return and fire, balancing symmetrical table depth with crisp pavilion angles.",
    bestFor: "Classic tension mounts, diamond studs, eternity bands.",
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "oval",
    name: "Oval Cut",
    facets: "58",
    ratio: "1.35 – 1.45",
    character:
      "Elongated silhouette that maximizes perceived surface area while maintaining continuous brilliant sparkle.",
    bestFor: "East-west rings, drop earrings, bridal pairs.",
    image:
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "baguette",
    name: "Baguette",
    facets: "14",
    ratio: "1.50 – 2.20",
    character:
      "Linear, glass-like geometry with pure rectangular symmetry designed for clean channel and flush settings.",
    bestFor: "Architectural cuffs, interlocking wedding bands, side accents.",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80",
  },
];

export default function CutComparison() {
  const [selectedId, setSelectedId] = useState(CUTS[0].id);
  const active = CUTS.find((c) => c.id === selectedId) || CUTS[0];

  return (
    <section
      id="cut-guide"
      aria-label="Signature Diamond Cut Guide"
      className="border-b border-ink/15 bg-warm px-5 py-20 text-ink md:px-10 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-ink/60">
              <span
                className="inline-block h-1.5 w-6 bg-ink"
                aria-hidden="true"
              />
              <span>Cut Architecture</span>
            </p>
            <h2 className="display-lg">Compare Silhouettes</h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-ink/70 md:text-right md:text-sm">
            Select a cut to inspect its facet count, proportion ratio, and ideal
            setting.
          </p>
        </div>

        {/* Selector Tabs */}
        <div
          role="tablist"
          aria-label="Diamond cuts"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CUTS.map((cut) => {
            const isActive = cut.id === active.id;
            return (
              <button
                key={cut.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(cut.id)}
                className={`border px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-accent"
                    : "border-ink/20 bg-transparent text-ink hover:border-ink"
                }`}
              >
                {cut.name}
              </button>
            );
          })}
        </div>

        {/* Active Cut Details Grid */}
        <div className="grid grid-cols-1 gap-8 border border-ink/15 lg:grid-cols-12">
          <div className="overflow-hidden border-b border-ink/15 lg:col-span-5 lg:border-b-0 lg:border-r">
            <img
              src={active.image}
              alt={`${active.name} diamond showcase`}
              width="900"
              height="900"
              loading="lazy"
              className="aspect-[4/3] h-full w-full object-cover lg:aspect-square"
            />
          </div>

          <div className="flex flex-col justify-between p-6 md:p-10 lg:col-span-7">
            <div>
              <h3 className="font-display text-3xl tracking-tight uppercase md:text-5xl">
                {active.name}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/80 md:text-base">
                {active.character}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-ink/15 py-6">
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-ink/55">
                    Facet Count
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-ink">
                    {active.facets}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-medium tracking-[0.18em] uppercase text-ink/55">
                    Length / Width Ratio
                  </dt>
                  <dd className="mt-1 font-display text-3xl text-ink">
                    {active.ratio}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 text-xs leading-relaxed text-ink/70 md:text-sm">
                <strong className="font-semibold uppercase tracking-wider text-ink">
                  Best Suited For:{" "}
                </strong>
                {active.bestFor}
              </p>
            </div>

            <a
              href="#appointment"
              className="mt-8 inline-flex w-fit items-center gap-3 bg-accent px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-ink"
            >
              <span>Request {active.name} Viewing</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
