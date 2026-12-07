import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) return NextResponse.json({ error: "Trip not found" }, { status: 404 });

  try {
    const { action, optionId, voterId } = await req.json();

    if (action === "lock") {
      const sorted = [...trip.poll.options].sort(
        (a, b) => b.votes.length - a.votes.length
      );
      if (sorted[0]) {
        trip.poll.lockedWinner = sorted[0].label;
        trip.destination = sorted[0].label;
      }
      return NextResponse.json({ poll: trip.poll, destination: trip.destination });
    }

    if (!optionId || !voterId) {
      return NextResponse.json(
        { error: "optionId and voterId are required" },
        { status: 400 }
      );
    }

    // Remove previous vote by this voter
    for (const opt of trip.poll.options) {
      opt.votes = opt.votes.filter((v) => v !== voterId);
    }
    const target = trip.poll.options.find((o) => o.id === optionId);
    if (!target) {
      return NextResponse.json({ error: "Option not found" }, { status: 404 });
    }
    target.votes.push(voterId);
    return NextResponse.json({ poll: trip.poll });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
