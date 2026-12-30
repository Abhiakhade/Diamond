import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  collection: "Rings",
  date: "",
  message: "",
};

export default function AppointmentForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your full name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.phone && !/^[0-9+\-\s()]{7,18}$/.test(form.phone)) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="appointment"
      aria-label="Book a Private Appointment"
      className="border-b border-ink/15 bg-warm px-5 py-20 text-ink md:px-10 md:py-28"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Copy */}
        <div className="lg:col-span-5">
          <p className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase text-ink/60">
            <span
              className="inline-block h-1.5 w-6 bg-ink"
              aria-hidden="true"
            />
            <span>08 — Private Viewing</span>
          </p>

          <h2 className="display-lg">
            Book An
            <br />
            Atelier Visit
          </h2>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/75 md:text-base">
            Inspect loose stones, compare cuts under natural light, or begin a
            bespoke bridal commission in our private studio.
          </p>

          <div className="mt-8 border-t border-ink/15 pt-6 text-xs tracking-wider uppercase text-ink/65">
            <p className="font-semibold text-ink">Response Window</p>
            <p className="mt-1">
              Usually within 24 hours · Mon – Sat, 10:00 – 19:00
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="border border-ink/15 bg-warm p-6 md:p-10 lg:col-span-7">
          {submitted ? (
            <div className="flex min-h-[340px] flex-col items-start justify-center">
              <span className="mb-4 inline-block bg-accent px-3 py-1 text-xs font-semibold tracking-widest uppercase text-ink">
                Request Confirmed
              </span>
              <h3 className="font-display text-3xl uppercase md:text-4xl">
                We&apos;ll Be In Touch Shortly
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/75">
                Thank you, <strong className="text-ink">{form.name}</strong>.
                Your inquiry for{" "}
                <strong className="text-ink">{form.collection}</strong> has been
                logged locally. We&apos;ll reach out to{" "}
                <strong className="text-ink">{form.email}</strong> to confirm
                your viewing slot.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-8 border border-ink px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase transition-colors hover:bg-ink hover:text-warm"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Aarav Mehta"
                    className="w-full border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
                  />
                  {errors.name && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-ink underline decoration-2"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="w-full border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
                  />
                  {errors.email && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-ink underline decoration-2"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    Phone (Optional)
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="+91 98765 43210"
                    className="w-full border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
                  />
                  {errors.phone && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-ink underline decoration-2"
                    >
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Preferred Collection */}
                <div>
                  <label
                    htmlFor="collection"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase"
                  >
                    Collection Interest
                  </label>
                  <select
                    id="collection"
                    name="collection"
                    value={form.collection}
                    onChange={handleChange}
                    className="w-full border border-ink/25 bg-warm px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
                  >
                    <option value="Rings">Rings</option>
                    <option value="Necklaces">Necklaces</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelets">Bracelets</option>
                    <option value="Pendants">Pendants</option>
                    <option value="Bridal Sets">Bridal Sets</option>
                    <option value="Bespoke Commission">
                      Bespoke Commission
                    </option>
                  </select>
                </div>
              </div>

              {/* Preferred Date */}
              <div>
                <label
                  htmlFor="date"
                  className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase"
                >
                  Preferred Date (Optional)
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold tracking-[0.14em] uppercase"
                >
                  Notes
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="3"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share carat range, metal preference, or timeline..."
                  className="w-full resize-none border border-ink/25 bg-transparent px-4 py-3 text-sm outline-none transition-colors focus:border-ink"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-3 bg-accent px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-ink transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 sm:w-auto"
              >
                <span>Request Appointment</span>
                <span aria-hidden="true">→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
