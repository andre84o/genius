import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Genius",
  description:
    "Discover the story behind Genius — a restaurant, bar and lounge experience on the coast of Spain.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
            Our Story
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-[0.15em] uppercase mb-6">
            About Genius
          </h1>
          <p className="text-[var(--foreground)]/50 leading-relaxed max-w-xl mx-auto">
            Born from a passion for exceptional dining, handcrafted cocktails, and
            the magnetic energy of Spanish nightlife.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-2xl font-light tracking-wide mb-6 text-[var(--foreground)]">
              The Beginning
            </h2>
            <p className="text-[var(--foreground)]/50 leading-relaxed mb-4">
              Genius was founded with a simple vision: to create a place where
              the warmth of Mediterranean hospitality meets the sophistication of
              modern dining culture.
            </p>
            <p className="text-[var(--foreground)]/50 leading-relaxed">
              Nestled along the Spanish coast, our space was designed to evolve
              with the night — from an elegant dinner setting to a vibrant lounge
              where conversations flow as freely as the cocktails.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-light tracking-wide mb-6 text-[var(--foreground)]">
              Our Philosophy
            </h2>
            <p className="text-[var(--foreground)]/50 leading-relaxed mb-4">
              We believe dining is more than a meal. It is an experience that
              engages all senses — the aroma of fresh herbs, the warmth of
              candlelight, the clink of a perfectly crafted cocktail.
            </p>
            <p className="text-[var(--foreground)]/50 leading-relaxed">
              Every detail at Genius is intentional. From our locally sourced
              ingredients to the carefully curated music, we create moments that
              linger long after the evening ends.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 px-6 bg-[var(--surface)]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
              What Drives Us
            </p>
            <h2 className="text-3xl md:text-4xl font-light tracking-wide">
              Our Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Quality",
                text: "We source the finest ingredients and spirits, never compromising on what reaches your table.",
              },
              {
                title: "Atmosphere",
                text: "Every element — light, sound, space — is crafted to create an unforgettable ambiance.",
              },
              {
                title: "Hospitality",
                text: "Warm, attentive, and genuine. We treat every guest as if they were the only one in the room.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-12 h-[1px] bg-[var(--gold)]/40 mx-auto mb-6" />
                <h3 className="text-sm tracking-[0.2em] uppercase text-[var(--gold)] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--foreground)]/50 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
            The Team
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-8">
            People Behind Genius
          </h2>
          <p className="text-[var(--foreground)]/50 leading-relaxed max-w-xl mx-auto">
            Our team of chefs, mixologists, and hosts share a common dedication
            to excellence. Together, we bring years of experience from some of
            the finest establishments across Europe to your table.
          </p>
        </div>
      </section>
    </main>
  );
}
