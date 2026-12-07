import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

function computeDateOverlap(preferences) {
  const counts = {};
  for (const pref of preferences) {
    for (const d of pref.availableDates || []) {
      counts[d] = (counts[d] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => b.count - a.count || a.date.localeCompare(b.date));
}

export async function GET(_req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });
  return NextResponse.json({
    preferences: trip.preferences,
    overlap: computeDateOverlap(trip.preferences),
  });
}

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });
  try {
    const { name, budget, mood, availableDates } = await req.json();
    if (!name) {
      return NextResponse.json({ error: "Member name is required" }, { status: 400 });
    }
    const existingIdx = trip.preferences.findIndex(
      (p) => p.name.toLowerCase() === name.trim().toLowerCase()
    );
    const entry = {
      memberId: `m-${name.trim().toLowerCase()}`,
      name: name.trim(),
      budget: Number(budget) || 10000,
      mood: mood || "Beach & Chill",
      availableDates: Array.isArray(availableDates) ? availableDates : [],
    };
    if (existingIdx >= 0) {
      trip.preferences[existingIdx] = entry;
    } else {
      trip.preferences.push(entry);
    }
    return NextResponse.json({
      preferences: trip.preferences,
      overlap: computeDateOverlap(trip.preferences),
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
