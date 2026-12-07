import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "group-trip-planner",
    timestamp: new Date().toISOString(),
  });
}
