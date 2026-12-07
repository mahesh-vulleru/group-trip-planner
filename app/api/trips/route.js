import { NextResponse } from "next/server";
import { createTrip, listTrips } from "../../../lib/store";

export async function GET() {
  return NextResponse.json({ trips: listTrips() });
}

export async function POST(req) {
  try {
    const body = await req.json();
    if (!body.title || !body.organizer) {
      return NextResponse.json(
        { error: "Trip title and organizer name are required." },
        { status: 400 }
      );
    }
    const trip = createTrip({
      title: body.title,
      organizer: body.organizer,
      phone: body.phone,
      budgetPerPerson: body.budgetPerPerson,
    });
    return NextResponse.json({ trip }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
