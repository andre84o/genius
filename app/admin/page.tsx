import type { Metadata } from "next";
import AdminDashboard from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin — Genius",
  description: "Manage bookings and reservations.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="pt-28 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] uppercase text-[var(--gold)] mb-3">
            Administration
          </p>
          <h1 className="text-3xl md:text-4xl font-light tracking-wide">
            Bookings
          </h1>
        </div>
        <AdminDashboard />
      </div>
    </main>
  );
}
