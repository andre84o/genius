import type { Metadata } from "next";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Table — Genius",
  description:
    "Reserve your table at Genius. Choose indoor or outdoor seating for an unforgettable evening.",
};

export default function BookingPage() {
  return (
    <main>
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-4">
            Reservations
          </p>
          <h1 className="text-4xl md:text-6xl font-light tracking-[0.15em] uppercase mb-6">
            Book a Table
          </h1>
          <p className="text-[var(--foreground)]/50 leading-relaxed max-w-xl mx-auto">
            Select your preferred seating, date, and time. We will confirm your
            reservation as soon as possible.
          </p>
        </div>
      </section>

      {/* Table Info */}
      <section className="px-6 pb-12">
        <div className="max-w-2xl mx-auto grid grid-cols-2 gap-4">
          <div className="text-center p-6 border border-white/5">
            <p className="text-2xl font-light text-[var(--gold)] mb-1">8</p>
            <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)]">
              Indoor Tables
            </p>
          </div>
          <div className="text-center p-6 border border-white/5">
            <p className="text-2xl font-light text-[var(--gold)] mb-1">4</p>
            <p className="text-xs tracking-[0.2em] uppercase text-[var(--muted)]">
              Outdoor Tables
            </p>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <BookingForm />
        </div>
      </section>
    </main>
  );
}
