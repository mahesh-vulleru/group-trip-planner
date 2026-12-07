import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  try {
    const body = await req.json();

    if (body.kind === "booking") {
      const booking = {
        id: `bk-${Date.now()}`,
        type: body.type || "Stay",
        provider: body.provider?.trim() || "Booking",
        ref: body.ref?.trim() || `REF-${Math.floor(1000 + Math.random() * 9000)}`,
        status: "Confirmed",
      };
      trip.bookings.push(booking);
      return NextResponse.json({ bookings: trip.bookings }, { status: 201 });
    }

    if (body.action === "toggle") {
      const item = trip.packing.find((p) => p.id === body.itemId);
      if (item) item.packed = !item.packed;
      return NextResponse.json({ packing: trip.packing });
    }

    if (!body.item) {
      return NextResponse.json({ error: "Item name is required" }, { status: 400 });
    }
    const newItem = {
      id: `pk-${Date.now()}`,
      item: body.item.trim(),
      assignedTo: body.assignedTo || trip.members[0]?.name || "Anyone",
      packed: false,
    };
    trip.packing.push(newItem);
    return NextResponse.json({ packing: trip.packing }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
