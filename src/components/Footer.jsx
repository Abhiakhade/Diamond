const NAV_LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#showcase-3d", label: "3D Optical Cut" },
  { href: "#cut-guide", label: "Cut Guide" },
  { href: "#gallery", label: "Gallery" },
  { href: "#craftsmanship", label: "Craftsmanship" },
  { href: "#faq", label: "FAQ" },
];

const SOCIAL_LINKS = [
  { href: "https://instagram.com", label: "Instagram" },
  { href: "https://pinterest.com", label: "Pinterest" },
  { href: "https://linkedin.com", label: "LinkedIn" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-hidden border-t border-warm/15 bg-ink px-5 pb-8 pt-16 text-warm md:px-10 md:pt-24">
      <div className="mx-auto max-w-[1600px]">
        {/* Top Multi-Column Grid */}
        <div className="grid grid-cols-1 gap-12 border-b border-warm/15 pb-14 md:grid-cols-12">
          {/* Brand & Direct CTA */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="inline-flex items-center gap-2.5 font-display text-3xl tracking-wider uppercase text-warm"
            >
              <span
                className="inline-block h-2.5 w-2.5 bg-accent"
                aria-hidden="true"
              />
              <span>DIAM</span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-warm/70">
              Architectural fine diamond jewellery. Ethically sourced, optically
              engineered, and handcrafted in recycled 950 platinum and 18K gold.
            </p>

            <a
              href="#appointment"
              className="mt-7 inline-flex items-center gap-3 bg-accent px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-ink transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Book Private Viewing</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="md:col-span-2">
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-accent">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm text-warm/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Atelier Info */}
          <div className="md:col-span-3">
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-accent">
              Atelier
            </h3>
            <address className="not-italic text-sm leading-relaxed text-warm/80">
              Level 4, Diamond Bourse District
              <br />
              Varachha Road, Surat
              <br />
              Gujarat 395006, India
              <p className="mt-3 text-xs tracking-wider uppercase text-warm/50">
                Mon – Sat · 10:00 – 19:00 IST
              </p>
              <a
                href="mailto:studio@diamjewels.com"
                className="mt-3 inline-block border-b border-warm/40 pb-0.5 transition-colors hover:border-accent hover:text-accent"
              >
                studio@diamjewels.com
              </a>
            </address>
          </div>

          {/* Socials */}
          <div className="md:col-span-2">
            <h3 className="mb-4 text-[11px] font-semibold tracking-[0.2em] uppercase text-accent">
              Connect
            </h3>
            <ul className="space-y-2.5 text-sm text-warm/80">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-xs opacity-60">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div
          aria-hidden="true"
          className="select-none border-b border-warm/15 py-6 text-center md:py-10"
        >
          <p className="font-display text-[clamp(4.5rem,22vw,20rem)] leading-[0.82] tracking-tight uppercase text-warm/[0.06]">
            DIAM
          </p>
        </div>

        {/* Bottom Copyright & Utility Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-[11px] tracking-[0.18em] uppercase text-warm/50 sm:flex-row sm:items-center">
          <p>© {year} DIAM JEWELLERY. ALL RIGHTS RESERVED.</p>
          <a
            href="#hero"
            className="border border-warm/20 px-4 py-2 text-warm/80 transition-colors hover:border-accent hover:text-accent"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
