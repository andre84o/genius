import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background - dark elegant gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1208] via-[#0a0a0a] to-[#0d0d1a]" />
        <div className="absolute inset-0 hero-gradient" />

        {/* Decorative circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-[var(--gold)]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-[var(--gold)]/5" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="animate-fade-in-up text-xs tracking-[0.4em] uppercase text-[var(--gold)] mb-6">
            Restaurant &middot; Bar &middot; Lounge
          </p>
          <h1 className="animate-fade-in-up animation-delay-200 text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] uppercase text-[var(--foreground)] mb-6">
            Genius
          </h1>
          <p className="animate-fade-in-up animation-delay-400 text-base md:text-lg text-[var(--foreground)]/60 font-light leading-relaxed max-w-xl mx-auto mb-10">
            An exclusive dining and lounge experience on the coast of Spain.
            Where refined cuisine meets the art of the night.
          </p>
          <div className="animate-fade-in-up animation-delay-600">
            <Link
              href="/booking"
              className="inline-block border border-[var(--gold)]/40 text-[var(--gold)] text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[var(--gold)]/10 transition-all duration-300"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>

      {/* Concept Section */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
              The Experience
            </p>
            <h2 className="text-3xl md:text-4xl font-light tracking-wide text-[var(--foreground)] mb-6">
              More Than a Restaurant
            </h2>
            <p className="text-[var(--foreground)]/50 leading-relaxed mb-4">
              Genius is where culinary artistry meets the vibrant energy of Mediterranean nights.
              Our chefs craft each dish with locally sourced ingredients, drawing inspiration from
              the rich flavours of Spain.
            </p>
            <p className="text-[var(--foreground)]/50 leading-relaxed">
              As the evening unfolds, the restaurant transforms into an elegant lounge —
              signature cocktails, curated music, and an atmosphere designed for those who
              appreciate the finer things.
            </p>
          </div>
          <div className="relative aspect-[4/5] bg-[var(--surface)] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/5 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-[1px] bg-[var(--gold)]/30 mx-auto mb-4" />
                <p className="text-xs tracking-[0.3em] uppercase text-[var(--muted)]">
                  Dining &amp; Lounge
                </p>
                <div className="w-16 h-[1px] bg-[var(--gold)]/30 mx-auto mt-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 px-6 bg-[var(--surface)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
              What We Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-light tracking-wide">
              Three Worlds, One Destination
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Restaurant",
                description:
                  "Mediterranean cuisine reimagined with modern technique and the finest local ingredients.",
              },
              {
                title: "Bar",
                description:
                  "Signature cocktails and a curated selection of wines and spirits from across Spain and beyond.",
              },
              {
                title: "Lounge",
                description:
                  "An intimate space to unwind with ambient music, premium drinks, and exceptional company.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-8 border border-white/5 hover:border-[var(--gold)]/20 transition-all duration-500"
              >
                <h3 className="text-lg tracking-[0.15em] uppercase text-[var(--gold)] mb-4 font-light">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--foreground)]/50 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hours & Location Teaser */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
            Visit Us
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-wide mb-8">
            Open Every Evening
          </h2>
          <div className="space-y-2 text-[var(--foreground)]/50 mb-10">
            <p>Tuesday — Thursday: 18:00 – 01:00</p>
            <p>Friday — Saturday: 18:00 – 03:00</p>
            <p>Sunday: 18:00 – 00:00</p>
            <p className="text-[var(--muted)] text-sm mt-4">Monday: Closed</p>
          </div>
          <Link
            href="/contact"
            className="inline-block border border-[var(--gold)]/40 text-[var(--gold)] text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[var(--gold)]/10 transition-all duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
