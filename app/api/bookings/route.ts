import { NextRequest, NextResponse } from "next/server";
import { addBooking, getBookings, isSlotAvailable } from "@/lib/bookings";
import { TableZone } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date");
  const status = searchParams.get("status");

  let bookings = getBookings();

  if (date) {
    bookings = bookings.filter((b) => b.date === date);
  }
  if (status) {
    bookings = bookings.filter((b) => b.status === status);
  }

  bookings.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json(bookings);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, phone, date, time, guests, zone, notes } = body;

  // Validate required fields
  if (!name || !email || !phone || !date || !time || !guests || !zone) {
    return NextResponse.json(
      { error: "All fields are required." },
      { status: 400 }
    );
  }

  // Validate zone
  if (zone !== "indoor" && zone !== "outdoor") {
    return NextResponse.json(
      { error: "Zone must be indoor or outdoor." },
      { status: 400 }
    );
  }

  // Validate guests
  const guestCount = Number(guests);
  if (guestCount < 1 || guestCount > 8) {
    return NextResponse.json(
      { error: "Guest count must be between 1 and 8." },
      { status: 400 }
    );
  }

  // Validate date is not in the past
  const today = new Date().toISOString().split("T")[0];
  if (date < today) {
    return NextResponse.json(
      { error: "Cannot book a date in the past." },
      { status: 400 }
    );
  }

  // Validate not a Monday
  const dayOfWeek = new Date(date + "T12:00:00").getDay();
  if (dayOfWeek === 1) {
    return NextResponse.json(
      { error: "We are closed on Mondays." },
      { status: 400 }
    );
  }

  // Check availability
  if (!isSlotAvailable(date, time, zone as TableZone)) {
    return NextResponse.json(
      { error: `No ${zone} tables available for this time slot.` },
      { status: 400 }
    );
  }

  const booking = addBooking({
    name,
    email,
    phone,
    date,
    time,
    guests: guestCount,
    zone: zone as TableZone,
    notes: notes || "",
  });

  return NextResponse.json(booking, { status: 201 });
}
