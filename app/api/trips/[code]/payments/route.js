import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  try {
    const { paymentId } = await req.json();
    const payment = trip.payments.find((p) => p.id === paymentId);
    if (!payment) {
      return NextResponse.json({ error: "Payment record not found" }, { status: 404 });
    }
    payment.status = "paid";
    payment.upiRef = `UPI-${Math.floor(100000 + Math.random() * 900000)}`;
    return NextResponse.json({ payment, payments: trip.payments });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
