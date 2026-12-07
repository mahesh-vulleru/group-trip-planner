import { NextResponse } from "next/server";
import { getTrip } from "../../../../lib/store";

export async function GET(_req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) {
    return NextResponse.json({ error: "Trip not found" }, { status: 404 });
  }
  return NextResponse.json({ trip });
}
