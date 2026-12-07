import { NextResponse } from "next/server";
import { getTrip } from "../../../../../lib/store";

export async function POST(req, { params }) {
  const trip = getTrip(params.code);
  if (!trip) {
    return NextResponse.json({ error: "Trip not found" }, { status: 404 });
  }
  try {
    const { name, phone } = await req.json();
    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and phone number are required." },
        { status: 400 }
      );
    }
    const existing = trip.members.find(
      (m) => m.phone === phone.trim() || m.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (existing) {
      return NextResponse.json({ member: existing, trip });
    }
    const member = {
      id: `m${trip.members.length + 1}`,
      name: name.trim(),
      phone: phone.trim(),
      role: "member",
    };
    trip.members.push(member);
    trip.payments.push({
      id: `p${trip.payments.length + 1}`,
      memberId: member.id,
      name: member.name,
      amount: Math.round((trip.budgetPerPerson || 10000) / 2),
      status: "pending",
      upiRef: null,
    });
    return NextResponse.json({ member, trip }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
