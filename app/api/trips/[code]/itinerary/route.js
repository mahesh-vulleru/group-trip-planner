import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  try {
    const body = await req.json();

    if (body.action === "upvote") {
      const item = trip.itinerary.find((i) => i.id === body.itemId);
      if (item) item.votes = (item.votes || 0) + 1;
      return NextResponse.json({ itinerary: trip.itinerary });
    }

    if (body.action === "generate") {
      const dest = trip.destination && trip.destination !== "TBD" ? trip.destination : "Destination";
      const draft = [
        {
          id: `it-${Date.now()}-1`,
          day: 1,
          time: "11:00 AM",
          title: `Arrive & Check-in at ${dest}`,
          notes: "Freshen up and grab local lunch",
          votes: 1,
          comments: [],
        },
        {
          id: `it-${Date.now()}-2`,
          day: 2,
          time: "09:30 AM",
          title: `Explore Top Spots in ${dest}`,
          notes: "Group sightseeing & sunset viewpoint",
          votes: 1,
          comments: [],
        },
      ];
      trip.itinerary.push(...draft);
      return NextResponse.json({ itinerary: trip.itinerary });
    }

    if (!body.title) {
      return NextResponse.json({ error: "Activity title is required" }, { status: 400 });
    }
    const item = {
      id: `it-${Date.now()}`,
      day: Number(body.day) || 1,
      time: body.time || "10:00 AM",
      title: body.title.trim(),
      notes: body.notes?.trim() || "",
      votes: 1,
      comments: [],
    };
    trip.itinerary.push(item);
    return NextResponse.json({ item, itinerary: trip.itinerary }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
