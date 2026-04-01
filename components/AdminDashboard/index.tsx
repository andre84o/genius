"use client";

import { useState, useEffect, useCallback } from "react";
import type { Booking, BookingStatus, TableZone } from "@/lib/types";
import { TABLES } from "@/lib/types";

function formatDate(date: string): string {
  return date.replace(/-/g, "/");
}

const STATUS_COLORS: Record<BookingStatus, string> = {
  pending: "text-[var(--gold)] border-[var(--gold)]/30 bg-[var(--gold)]/5",
  approved: "text-emerald-400 border-emerald-400/30 bg-emerald-400/5",
  rejected: "text-[var(--muted)] border-white/10 bg-white/5",
};

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<BookingStatus | "all">(
    "all"
  );
  const [filterDate, setFilterDate] = useState("");
  const [approveTarget, setApproveTarget] = useState<string | null>(null);
  const [selectedTable, setSelectedTable] = useState<number>(1);
  const [actionError, setActionError] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    try {
      const params = new URLSearchParams();
      if (filterDate) params.set("date", filterDate);
      if (filterStatus !== "all") params.set("status", filterStatus);

      const res = await fetch(`/api/bookings?${params.toString()}`);
      const data = await res.json();
      setBookings(data);
    } catch {
      console.error("Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  }, [filterDate, filterStatus]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  async function handleApprove(id: string, tableNumber: number) {
    setActionError("");
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "approved", tableNumber }),
      });
      const data = await res.json();
      if (!res.ok) {
        setActionError(data.error);
        return;
      }
      setApproveTarget(null);
      fetchBookings();
    } catch {
      setActionError("Failed to approve booking.");
    }
  }

  async function handleReject(id: string) {
    setActionError("");
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "rejected" }),
      });
      if (!res.ok) {
        const data = await res.json();
        setActionError(data.error);
        return;
      }
      fetchBookings();
    } catch {
      setActionError("Failed to reject booking.");
    }
  }

  async function handleDelete(id: string) {
    setActionError("");
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        setActionError(data.error);
        return;
      }
      setDeleteConfirm(null);
      fetchBookings();
    } catch {
      setActionError("Failed to delete booking.");
    }
  }

  function getAvailableTables(booking: Booking): number[] {
    const occupiedTables = bookings
      .filter(
        (b) =>
          b.date === booking.date &&
          b.time === booking.time &&
          b.zone === booking.zone &&
          b.status === "approved" &&
          b.tableNumber !== null &&
          b.id !== booking.id
      )
      .map((b) => b.tableNumber as number);

    const total = TABLES[booking.zone as TableZone];
    const available: number[] = [];
    for (let i = 1; i <= total; i++) {
      if (!occupiedTables.includes(i)) available.push(i);
    }
    return available;
  }

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    approved: bookings.filter((b) => b.status === "approved").length,
    rejected: bookings.filter((b) => b.status === "rejected").length,
  };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <div className="flex gap-2">
          {(["all", "pending", "approved", "rejected"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-xs tracking-[0.1em] uppercase px-4 py-2 border transition-all duration-300 rounded-md ${
                filterStatus === s
                  ? "border-[var(--gold)]/60 text-[var(--gold)] bg-[var(--gold)]/5"
                  : "border-white/10 text-[var(--muted)] hover:border-white/20"
              }`}
            >
              {s} ({counts[s]})
            </button>
          ))}
        </div>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="bg-transparent border border-white/10 px-3 py-2 text-xs text-[var(--foreground)] focus:border-[var(--gold)]/50 focus:outline-none rounded-md"
        />
        {filterDate && (
          <button
            onClick={() => setFilterDate("")}
            className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Clear date
          </button>
        )}
      </div>

      {actionError && (
        <div className="border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-400 mb-6">
          {actionError}
        </div>
      )}

      {loading ? (
        <p className="text-[var(--muted)]">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-[var(--muted)]">No bookings found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="border border-white/5 bg-[var(--surface-light)] p-5 hover:border-white/10 transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                {/* Booking Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-sm font-medium text-[var(--foreground)]">
                      {booking.name}
                    </h3>
                    <span
                      className={`text-[10px] tracking-[0.1em] uppercase px-2 py-0.5 border rounded-md ${
                        STATUS_COLORS[booking.status]
                      }`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-xs">
                    <div>
                      <span className="text-[var(--muted)]">Date:</span>{" "}
                      <span className="text-[var(--foreground)]/70">
                        {formatDate(booking.date)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)]">Time:</span>{" "}
                      <span className="text-[var(--foreground)]/70">
                        {booking.time}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)]">Guests:</span>{" "}
                      <span className="text-[var(--foreground)]/70">
                        {booking.guests}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)]">Zone:</span>{" "}
                      <span className="text-[var(--foreground)]/70 capitalize">
                        {booking.zone}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)]">Email:</span>{" "}
                      <span className="text-[var(--foreground)]/70">
                        {booking.email}
                      </span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)]">Phone:</span>{" "}
                      <span className="text-[var(--foreground)]/70">
                        {booking.phone}
                      </span>
                    </div>
                    {booking.tableNumber && (
                      <div>
                        <span className="text-[var(--muted)]">Table:</span>{" "}
                        <span className="text-[var(--gold)]">
                          #{booking.tableNumber}
                        </span>
                      </div>
                    )}
                    <div>
                      <span className="text-[var(--muted)]">Ref:</span>{" "}
                      <span className="text-[var(--foreground)]/70 font-mono">
                        {booking.id.slice(0, 8).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {booking.notes && (
                    <p className="mt-2 text-xs text-[var(--foreground)]/40 italic">
                      &quot;{booking.notes}&quot;
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {booking.status === "pending" && (
                    <>
                      <button
                        onClick={() => {
                          const tables = getAvailableTables(booking);
                          setSelectedTable(tables[0] || 1);
                          setApproveTarget(booking.id);
                          setActionError("");
                        }}
                        className="text-xs tracking-[0.1em] uppercase px-3 py-1.5 border border-emerald-400/30 text-emerald-400 hover:bg-emerald-400/5 transition-all duration-300 rounded-md"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(booking.id)}
                        className="text-xs tracking-[0.1em] uppercase px-3 py-1.5 border border-red-400/30 text-red-400 hover:bg-red-400/5 transition-all duration-300 rounded-md"
                      >
                        Reject
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setDeleteConfirm(booking.id)}
                    className="text-xs tracking-[0.1em] uppercase px-3 py-1.5 border border-white/10 text-[var(--muted)] hover:text-red-400 hover:border-red-400/30 transition-all duration-300 rounded-md"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* Approve dialog - table selection */}
              {approveTarget === booking.id && (
                <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center gap-3">
                  <span className="text-xs text-[var(--muted)]">
                    Assign table:
                  </span>
                  <div className="flex gap-2">
                    {getAvailableTables(booking).map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTable(t)}
                        className={`w-8 h-8 text-xs border transition-all duration-300 rounded-md ${
                          selectedTable === t
                            ? "border-[var(--gold)]/60 text-[var(--gold)] bg-[var(--gold)]/10"
                            : "border-white/10 text-[var(--muted)] hover:border-white/20"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => handleApprove(booking.id, selectedTable)}
                    className="text-xs tracking-[0.1em] uppercase px-4 py-1.5 border border-emerald-400/40 text-emerald-400 hover:bg-emerald-400/10 transition-all duration-300 rounded-md"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => setApproveTarget(null)}
                    className="text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-[var(--surface)] border border-white/10 p-8 max-w-sm w-full mx-4 text-center">
            <p className="text-sm text-[var(--foreground)] mb-2">
              Delete this booking?
            </p>
            <p className="text-xs text-[var(--muted)] mb-6">
              This action cannot be undone.
            </p>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="text-xs tracking-[0.1em] uppercase px-4 py-2 border border-white/10 text-[var(--muted)] hover:text-[var(--foreground)] transition-all duration-300 rounded-md"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirm)}
                className="text-xs tracking-[0.1em] uppercase px-4 py-2 border border-red-400/30 text-red-400 hover:bg-red-400/5 transition-all duration-300 rounded-md"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
