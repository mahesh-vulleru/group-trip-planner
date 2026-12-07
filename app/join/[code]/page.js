"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button, Card, Input, Badge } from "../../../components/ui";

export default function JoinTripPage() {
  const { code } = useParams();
  const router = useRouter();
  const [trip, setTrip] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`/api/trips/${code}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setTrip(d?.trip || null))
      .catch(() => setTrip(null));
  }, [code]);

  async function handleJoin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/trips/${code}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not join trip");
      } else {
        router.push(`/trip/${code}`);
      }
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: "520px" }}>
      <h1>Join Trip</h1>
      {trip ? (
        <Card>
          <div className="between" style={{ marginBottom: "8px" }}>
            <h2 style={{ margin: 0 }}>{trip.title}</h2>
            <Badge>{trip.code}</Badge>
          </div>
          <p className="muted" style={{ marginTop: 0 }}>
            Organized by {trip.organizer} · {trip.members.length} members joined
          </p>
          <form onSubmit={handleJoin}>
            <Input
              id="join-name"
              label="Your Name"
              placeholder="e.g. Rohan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              id="join-phone"
              label="Phone Number"
              placeholder="e.g. 9876543214"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            {error && <p style={{ color: "var(--danger)" }}>{error}</p>}
            <Button type="submit" disabled={loading} style={{ width: "100%" }}>
              {loading ? "Joining..." : "Join Trip"}
            </Button>
          </form>
        </Card>
      ) : (
        <Card>
          <p className="muted">Looking up trip {code}...</p>
        </Card>
      )}
    </main>
  );
}
