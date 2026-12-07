"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Badge } from "../components/ui";

export default function HomePage() {
  const [code, setCode] = useState("");
  const router = useRouter();

  function handleJoin(e) {
    e.preventDefault();
    if (!code.trim()) return;
    router.push(`/trip/${code.trim().toUpperCase()}`);
  }

  return (
    <main>
      <Card
        style={{
          padding: "32px 24px",
          background:
            "linear-gradient(135deg, var(--card) 0%, var(--brand-soft) 100%)",
        }}
      >
        <Badge>v1.0 · All 10 Phases Live</Badge>
        <h1 style={{ fontSize: "32px", margin: "12px 0 8px", lineHeight: 1.2 }}>
          Plan group trips without the WhatsApp chaos.
        </h1>
        <p className="muted" style={{ maxWidth: "600px", marginBottom: "20px" }}>
          Vote on destinations, find overlapping dates, collect UPI pool payments, build a
          day-by-day itinerary, and settle expenses in one place.
        </p>
        <div className="row">
          <Link href="/create" className="btn">
            + Create a Trip
          </Link>
          <Link href="/trip/GOA2026" className="btn btn-secondary">
            Explore Demo Trip (GOA2026)
          </Link>
        </div>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Have an invite code?</h3>
        <form onSubmit={handleJoin} className="row" style={{ alignItems: "stretch" }}>
          <input
            aria-label="Trip invite code"
            placeholder="Enter 6-character code (e.g. GOA2026)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ flex: 1, margin: 0 }}
          />
          <Button type="submit">Open Trip</Button>
        </form>
      </Card>

      <div className="grid-3">
        <Card>
          <h4 style={{ marginTop: 0 }}>1. Vote & Align</h4>
          <p className="muted" style={{ fontSize: "14px", marginBottom: 0 }}>
            Collect budgets, moods, and available dates with an automatic overlap heatmap.
          </p>
        </Card>
        <Card>
          <h4 style={{ marginTop: 0 }}>2. Pool & Book</h4>
          <p className="muted" style={{ fontSize: "14px", marginBottom: 0 }}>
            Track who paid via UPI, store hotel & bus tickets, and manage packing lists.
          </p>
        </Card>
        <Card>
          <h4 style={{ marginTop: 0 }}>3. Split & Settle</h4>
          <p className="muted" style={{ fontSize: "14px", marginBottom: 0 }}>
            Log shared expenses and get minimized who-owes-whom transfers automatically.
          </p>
        </Card>
      </div>
    </main>
  );
}
