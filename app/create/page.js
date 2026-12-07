"use client";

import { useState } from "react";
import Link from "next/link";
import { Button, Card, Input, Badge } from "../../components/ui";

export default function CreateTripPage() {
  const [title, setTitle] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [phone, setPhone] = useState("");
  const [budget, setBudget] = useState("12000");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createdTrip, setCreatedTrip] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/trips", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          organizer,
          phone,
          budgetPerPerson: Number(budget),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create trip");
      } else {
        setCreatedTrip(data.trip);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const shareUrl =
    typeof window !== "undefined" && createdTrip
      ? `${window.location.origin}/join/${createdTrip.code}`
      : "";

  const whatsappHref = createdTrip
    ? `https://wa.me/?text=${encodeURIComponent(
        `Hey! Join our trip "${createdTrip.title}" on TripSync. Invite code: ${createdTrip.code} — ${shareUrl}`
      )}`
    : "#";

  return (
    <main style={{ maxWidth: "560px" }}>
      <h1>Create a Group Trip</h1>
      <p className="muted">
        Start a shared trip space in seconds. Invite friends via WhatsApp or a 6-character code.
      </p>

      {!createdTrip ? (
        <Card>
          <form onSubmit={handleSubmit}>
            <Input
              id="title"
              label="Trip Name"
              placeholder="e.g. Goa Monsoon Escape"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <Input
              id="organizer"
              label="Your Name"
              placeholder="e.g. Aarav"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              required
            />
            <Input
              id="phone"
              label="Phone Number"
              placeholder="e.g. 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Input
              id="budget"
              label="Estimated Budget per Person (₹)"
              type="number"
              min="1000"
              step="500"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
            {error && (
              <p style={{ color: "var(--danger)", fontSize: "14px", marginTop: 0 }}>
                {error}
              </p>
            )}
            <Button type="submit" disabled={loading} style={{ width: "100%" }}>
              {loading ? "Creating..." : "Create Trip & Get Invite Code"}
            </Button>
          </form>
        </Card>
      ) : (
        <Card>
          <div className="between">
            <h2 style={{ margin: 0 }}>{createdTrip.title}</h2>
            <Badge tone="success">Ready</Badge>
          </div>
          <p className="muted">Share this invite code with your friends:</p>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 800,
              letterSpacing: "4px",
              textAlign: "center",
              padding: "16px",
              borderRadius: "10px",
              background: "var(--brand-soft)",
              color: "var(--brand-text)",
              marginBottom: "16px",
            }}
          >
            {createdTrip.code}
          </div>
          <div className="row">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ flex: 1 }}
            >
              Share on WhatsApp
            </a>
            <Link
              href={`/trip/${createdTrip.code}`}
              className="btn btn-secondary"
              style={{ flex: 1 }}
            >
              Open Trip Dashboard
            </Link>
          </div>
        </Card>
      )}
    </main>
  );
}
