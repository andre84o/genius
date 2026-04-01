import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Genius",
  description:
    "Get in touch with Genius. Reserve a table, plan an event, or simply reach out.",
};

export default function ContactPage() {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
            Get in Touch
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-[0.15em] uppercase mb-6">
            Contact
          </h1>
          <p className="text-[var(--foreground)]/50 leading-relaxed max-w-xl mx-auto">
            We would love to hear from you. Whether it is a reservation, a
            private event, or simply a question — reach out to us.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          {/* Contact Details */}
          <div>
            <h2 className="text-2xl font-light tracking-wide mb-8 text-[var(--foreground)]">
              Information
            </h2>

            <div className="space-y-8">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
                  Address
                </p>
                <p className="text-[var(--foreground)]/60 leading-relaxed">
                  Paseo Marítimo, 42
                  <br />
                  29602 Marbella, Spain
                </p>
              </div>

              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
                  Phone
                </p>
                <a
                  href="tel:+34951000000"
                  className="text-[var(--foreground)]/60 hover:text-[var(--foreground)] transition-colors duration-300"
                >
                  +34 951 000 000
                </a>
              </div>

              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
                  Email
                </p>
                <a
                  href="mailto:hello@geniuslounge.es"
                  className="text-[var(--foreground)]/60 hover:text-[var(--foreground)] transition-colors duration-300"
                >
                  hello@geniuslounge.es
                </a>
              </div>

              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
                  Opening Hours
                </p>
                <div className="text-[var(--foreground)]/60 space-y-1">
                  <p>Tue — Thu: 18:00 – 01:00</p>
                  <p>Fri — Sat: 18:00 – 03:00</p>
                  <p>Sun: 18:00 – 00:00</p>
                  <p className="text-[var(--muted)] text-sm">Monday: Closed</p>
                </div>
              </div>

              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-2">
                  Follow Us
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors duration-300"
                    aria-label="Facebook"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--gold)] transition-colors duration-300"
                    aria-label="Instagram"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-light tracking-wide mb-8 text-[var(--foreground)]">
              Send a Message
            </h2>

            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
                >
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)]/60 focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 rounded-md"
                >
                  <option value="reservation" className="bg-[var(--surface)]">
                    Reservation
                  </option>
                  <option value="event" className="bg-[var(--surface)]">
                    Private Event
                  </option>
                  <option value="general" className="bg-[var(--surface)]">
                    General Inquiry
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 resize-none"
                />
              </div>

              <button
                type="submit"
                className="border border-[var(--gold)]/40 text-[var(--gold)] text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[var(--gold)]/10 transition-all duration-300 w-full md:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
