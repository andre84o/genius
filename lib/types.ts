export type TableZone = "indoor" | "outdoor";
export type BookingStatus = "pending" | "approved" | "rejected";

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  zone: TableZone;
  tableNumber: number | null;
  status: BookingStatus;
  notes: string;
  createdAt: string;
}

export const TABLES = {
  indoor: 8,
  outdoor: 4,
} as const;
