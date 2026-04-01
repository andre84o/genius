import { NextRequest, NextResponse } from "next/server";
import {
  getBookingById,
  updateBooking,
  deleteBooking,
  getAvailableTablesForSlot,
} from "@/lib/bookings";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { status, tableNumber } = body;

  const booking = getBookingById(id);
  if (!booking) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }

  if (status && !["pending", "approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  // If approving, require a table number
  if (status === "approved") {
    if (!tableNumber) {
      return NextResponse.json(
        { error: "Table number is required when approving." },
        { status: 400 }
      );
    }

    const available = getAvailableTablesForSlot(
      booking.date,
      booking.time,
      booking.zone
    );
    if (!available.includes(tableNumber)) {
      return NextResponse.json(
        { error: "That table is not available for this slot." },
        { status: 400 }
      );
    }
  }

  const updated = updateBooking(id, {
    status: status || booking.status,
    tableNumber: status === "approved" ? tableNumber : booking.tableNumber,
  });

  return NextResponse.json(updated);
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const success = deleteBooking(id);
  if (!success) {
    return NextResponse.json({ error: "Booking not found." }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
