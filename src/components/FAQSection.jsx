import { useState } from "react";

const FAQS = [
  {
    q: "Are all Diam stones certified and ethically sourced?",
    a: "Yes. Every center stone ships with independent GIA or IGI grading documentation and full origin traceability, whether mined conflict-free or precision lab-grown.",
  },
  {
    q: "Can I commission a bespoke ring or bridal set?",
    a: "Absolutely. You can select your loose stone under natural light at our atelier, approve a 3D CAD proportion render, and have the final piece hand-set in typically 3–5 weeks.",
  },
  {
    q: "Which metals do you work with?",
    a: "We craft exclusively in recycled 950 platinum and solid 18K yellow, white, or rose gold for long-term durability and crisp edge retention.",
  },
  {
    q: "Do you offer resizing and lifetime cleaning?",
    a: "Every Diam piece includes complimentary annual ultrasonic cleaning, prong tension checks, and one resizing adjustment within the first year.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="border-b border-warm/15 bg-ink px-5 py-20 text-warm md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-warm/60">
            <span
              className="inline-block h-1.5 w-6 bg-accent"
              aria-hidden="true"
            />
            <span>Questions</span>
          </p>
          <h2 className="display-lg text-warm">Common Inquiries</h2>
        </div>

        <div className="border-t border-warm/15 lg:col-span-8">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="border-b border-warm/15">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent"
                >
                  <span className="font-display text-xl tracking-wide uppercase md:text-2xl">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-xl font-light ${
                      isOpen ? "text-accent" : "text-warm/60"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <p className="max-w-2xl pb-6 text-sm leading-relaxed text-warm/75 md:text-base">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
