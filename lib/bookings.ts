import fs from "fs";
import path from "path";
import { Booking, TABLES, TableZone } from "./types";

const DATA_PATH = path.join(process.cwd(), "data", "bookings.json");

export function getBookings(): Booking[] {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveBookings(bookings: Booking[]): void {
  fs.writeFileSync(DATA_PATH, JSON.stringify(bookings, null, 2), "utf-8");
}

export function getBookingById(id: string): Booking | undefined {
  return getBookings().find((b) => b.id === id);
}

export function addBooking(
  data: Omit<Booking, "id" | "status" | "createdAt" | "tableNumber">
): Booking {
  const bookings = getBookings();
  const booking: Booking = {
    ...data,
    id: crypto.randomUUID(),
    status: "pending",
    tableNumber: null,
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  saveBookings(bookings);
  return booking;
}

export function updateBooking(
  id: string,
  updates: Partial<Pick<Booking, "status" | "tableNumber">>
): Booking | null {
  const bookings = getBookings();
  const index = bookings.findIndex((b) => b.id === id);
  if (index === -1) return null;
  bookings[index] = { ...bookings[index], ...updates };
  saveBookings(bookings);
  return bookings[index];
}

export function deleteBooking(id: string): boolean {
  const bookings = getBookings();
  const filtered = bookings.filter((b) => b.id !== id);
  if (filtered.length === bookings.length) return false;
  saveBookings(filtered);
  return true;
}

export function getAvailableTablesForSlot(
  date: string,
  time: string,
  zone: TableZone
): number[] {
  const bookings = getBookings();
  const occupiedTables = bookings
    .filter(
      (b) =>
        b.date === date &&
        b.time === time &&
        b.zone === zone &&
        b.status === "approved" &&
        b.tableNumber !== null
    )
    .map((b) => b.tableNumber as number);

  const totalTables = TABLES[zone];
  const available: number[] = [];
  for (let i = 1; i <= totalTables; i++) {
    if (!occupiedTables.includes(i)) {
      available.push(i);
    }
  }
  return available;
}

export function isSlotAvailable(
  date: string,
  time: string,
  zone: TableZone
): boolean {
  return getAvailableTablesForSlot(date, time, zone).length > 0;
}
