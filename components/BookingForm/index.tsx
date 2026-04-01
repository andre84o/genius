"use client";

import { useState } from "react";
import { format } from "date-fns";
import type { TableZone } from "@/lib/types";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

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
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  function handleDateSelect(date: Date | undefined) {
    setSelectedDate(date);
    if (date) {
      setForm({ ...form, date: format(date, "yyyy-MM-dd") });
    } else {
      setForm({ ...form, date: "" });
    }
    setCalendarOpen(false);
  }

  function isDateDisabled(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // Disable past dates and Mondays (restaurant closed)
    return date <= today || date.getDay() === 1;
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
        <p className="text-muted-foreground mb-2">
          Your reservation request has been submitted.
        </p>
        <p className="text-muted-foreground mb-6">
          Reference:{" "}
          <span className="text-[var(--gold)] font-mono">{bookingRef}</span>
        </p>
        <p className="text-sm text-[var(--muted-foreground)]">
          We will confirm your booking shortly via email.
        </p>
        <button
          onClick={() => {
            setSuccess(false);
            setSelectedDate(undefined);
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
        <p className="text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-3">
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
                  : "border-white/10 text-muted-foreground hover:border-white/20"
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
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-3 text-foreground focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-3 text-foreground focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
          />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2"
        >
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 py-3 text-foreground focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300"
        />
      </div>

      {/* Date, Time, Guests */}
      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2">
            Date
          </label>
          <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
            <PopoverTrigger
              className="w-full bg-transparent border-b border-white/10 py-3 text-left hover:border-white/20 focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 cursor-pointer"
            >
              {selectedDate ? (
                <span className="text-foreground">
                  {format(selectedDate, "yyyy/MM/dd")}
                </span>
              ) : (
                <span className="text-muted-foreground/50">
                  yyyy/mm/dd
                </span>
              )}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleDateSelect}
                disabled={isDateDisabled}
              />
            </PopoverContent>
          </Popover>
        </div>
        <div>
          <label
            htmlFor="time"
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2"
          >
            Time
          </label>
          <select
            id="time"
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className="w-full bg-transparent border-b border-white/10 py-3 text-foreground focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 rounded-md"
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
            className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2"
          >
            Guests
          </label>
          <select
            id="guests"
            value={form.guests}
            onChange={(e) =>
              setForm({ ...form, guests: Number(e.target.value) })
            }
            className="w-full bg-transparent border-b border-white/10 py-3 text-foreground focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 rounded-md"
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
          className="block text-xs tracking-[0.15em] uppercase text-[var(--muted-foreground)] mb-2"
        >
          Special Requests (optional)
        </label>
        <textarea
          id="notes"
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          className="w-full bg-transparent border-b border-white/10 py-3 text-foreground focus:border-[var(--gold)]/50 focus:outline-none transition-colors duration-300 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting || !form.date}
        className="border border-[var(--gold)]/40 text-[var(--gold)] text-sm tracking-[0.2em] uppercase px-10 py-4 hover:bg-[var(--gold)]/10 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed w-full md:w-auto"
      >
        {submitting ? "Submitting..." : "Request Reservation"}
      </button>
    </form>
  );
}
