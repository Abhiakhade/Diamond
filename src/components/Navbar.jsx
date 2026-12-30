import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#showcase-3d", label: "3D Cut" },
  { href: "#gallery", label: "Gallery" },
  { href: "#craftsmanship", label: "Process" },
  { href: "#appointment", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll & Escape to close mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between border-b border-warm/15 bg-ink/80 px-5 py-4 text-warm backdrop-blur-md md:px-10 md:py-5">
        <a
          href="#hero"
          className="flex items-center gap-2.5 font-display text-xl tracking-wider uppercase text-warm"
        >
          <span className="inline-block h-2 w-2 bg-accent" aria-hidden="true" />
          <span>DIAM</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-xs font-medium tracking-widest uppercase md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#appointment"
            className="hidden border border-warm/30 px-4 py-2 text-xs font-medium tracking-widest uppercase transition-colors hover:border-accent hover:bg-accent hover:text-ink sm:inline-block"
          >
            Book Visit
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="border border-warm/30 px-3 py-2 text-xs font-medium tracking-widest uppercase transition-colors hover:border-accent hover:text-accent md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink/95 px-6 py-6 text-warm backdrop-blur-md md:hidden"
        >
          <div className="flex items-center justify-between border-b border-warm/15 pb-4">
            <span className="font-display text-xl tracking-wider uppercase">
              DIAM
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="border border-warm/30 px-3 py-1.5 text-xs uppercase tracking-widest hover:border-accent hover:text-accent"
            >
              Close
            </button>
          </div>

          <nav className="flex flex-col gap-5 py-8">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-warm/10 pb-3 font-display text-4xl uppercase tracking-wide transition-colors hover:text-accent"
              >
                <span>{link.label}</span>
                <span className="font-sans text-xs tracking-widest text-warm/50">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <a
            href="#appointment"
            onClick={() => setMenuOpen(false)}
            className="inline-flex w-full items-center justify-center gap-3 bg-accent px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-ink"
          >
            <span>Book Atelier Visit</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      )}
    </>
  );
}
