"use client";

import { useState, useRef } from "react";
import type { TableZone } from "@/lib/types";

const TIME_SLOTS = [
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
  "22:30",
  "23:00",
  "23:30",
];

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: 2,
    zone: "indoor" as TableZone,
    notes: "",
  });
  const dateInputRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  function getMinDate() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setBookingRef(data.id.slice(0, 8).toUpperCase());
      setSuccess(true);
    } catch {
      setError("Failed to submit booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-[1px] bg-[var(--gold)]/40 mx-auto mb-6" />
        <h3 className="text-2xl font-light tracking-wide mb-4">
          Booking Received
        </h3>
        <p className="text-[var(--foreground)]/50 mb-2">
          Your reservation request has been submitted.
        </p>
        <p className="text-[var(--foreground)]/50 mb-6">
          Reference:{" "}
          <span className="text-[var(--gold)] font-mono">{bookingRef}</span>
        </p>
        <p className="text-sm text-[var(--muted)]">
          We will confirm your booking shortly via email.
        </p>
        <button
          onClick={() => {
            setSuccess(false);
            setForm({
              name: "",
              email: "",
              phone: "",
              date: "",
              time: "19:00",
              guests: 2,
              zone: "indoor",
              notes: "",
            });
          }}
          className="mt-8 border border-[var(--gold)]/40 text-[var(--gold)] text-sm tracking-[0.2em] uppercase px-8 py-3 hover:bg-[var(--gold)]/10 transition-all duration-300"
        >
          New Booking
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Zone Toggle */}
      <div>
        <p className="text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-3">
          Seating Preference
        </p>
        <div className="flex gap-3">
          {(["indoor", "outdoor"] as const).map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setForm({ ...form, zone: z })}
              className={`flex-1 py-3 text-sm tracking-[0.15em] uppercase border transition-all duration-300 ${
                form.zone === z
                  ? "border-[var(--gold)]/60 text-[var(--gold)] bg-[var(--gold)]/5"
                  : "border-white/10 text-[var(--foreground)]/40 hover:border-white/20"
              }`}
            >
              {z === "indoor" ? "Indoor (8 tables)" : "Outdoor (4 tables)"}
            </button>
          ))}
        </div>
      </div>

      {/* Name & Email */}
      <div className="grid md:grid-cols-2 gap-6">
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
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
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
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
        >
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
        />
      </div>

      {/* Date, Time, Guests */}
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label
            htmlFor="date"
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
          >
            Date
          </label>
          <div
            className="relative cursor-pointer"
            onClick={() => dateInputRef.current?.showPicker?.()}
          >
            <input
              type="date"
              id="date"
              ref={dateInputRef}
              required
              min={getMinDate()}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="date-input w-full bg-transparent border-b border-white/10 py-3 text-transparent cursor-pointer focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
            />
            <span className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--foreground)]">
              {form.date
                ? form.date.replace(/-/g, "/")
                : "yyyy/mm/dd"}
            </span>
          </div>
        </div>
        <div>
          <label
            htmlFor="time"
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
          >
            Time
          </label>
          <select
            id="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 rounded-md"
          >
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t} className="bg-[var(--surface)]">
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label
            htmlFor="guests"
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
          >
            Guests
          </label>
          <select
            id="guests"
            value={form.guests}
            onChange={(e) =>
              setForm({ ...form, guests: Number(e.target.value) })
            }
            className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 rounded-md"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <option key={n} value={n} className="bg-[var(--surface)]">
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label
          htmlFor="notes"
          className="block text-xs tracking-[0.15em] uppercase text-[var(--muted)] mb-2"
        >
          Special Requests (optional)
        </label>
        <textarea
          id="notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 py-3 text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="border border-[var(--gold)]/40 text-[var(--gold)] text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[var(--gold)]/10 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed w-full md:w-auto"
      >
        {submitting ? "Submitting..." : "Request Reservation"}
      </button>
    </form>
  );
}
