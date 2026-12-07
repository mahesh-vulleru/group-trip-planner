"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, Badge, Button } from "../../../components/ui";
import PreferencesTab from "../../../components/trip/PreferencesTab";
import DestinationsPollTab from "../../../components/trip/DestinationsPollTab";
import PaymentsTab from "../../../components/trip/PaymentsTab";
import ItineraryTab from "../../../components/trip/ItineraryTab";
import ExpensesTab from "../../../components/trip/ExpensesTab";
import BookingsChecklistTab from "../../../components/trip/BookingsChecklistTab";
import { STRINGS } from "../../../lib/i18n";

export default function TripDashboardPage() {
  const { code } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");
  const [lang, setLang] = useState("en");

  const t = STRINGS[lang] || STRINGS.en;

  const fetchTrip = useCallback(async () => {
    try {
      const res = await fetch(`/api/trips/${code}`);
      if (res.ok) {
        const data = await res.json();
        setTrip(data.trip);
      }
    } finally {
      setLoading(false);
    }
  }, [code]);

  useEffect(() => {
    fetchTrip();
  }, [fetchTrip]);

  if (loading) {
    return (
      <main>
        <Card>
          <p className="muted">Loading trip {code}...</p>
        </Card>
      </main>
    );
  }

  if (!trip) {
    return (
      <main>
        <Card>
          <h2>Trip not found</h2>
          <p className="muted">No trip found with code {code}.</p>
          <Link href="/create" className="btn">
            Create a New Trip
          </Link>
        </Card>
      </main>
    );
  }

  const tabs = [
    { id: "overview", label: t.overview },
    { id: "preferences", label: t.preferences },
    { id: "poll", label: t.poll },
    { id: "payments", label: t.payments },
    { id: "itinerary", label: t.itinerary },
    { id: "expenses", label: t.expenses },
    { id: "bookings", label: t.bookings },
  ];

  const shareUrl =
    typeof window !== "undefined" ? `${window.location.origin}/join/${trip.code}` : "";
  const waHref = `https://wa.me/?text=${encodeURIComponent(
    `Join "${trip.title}" on TripSync! Code: ${trip.code} — ${shareUrl}`
  )}`;

  return (
    <main>
      <Card>
        <div className="between">
          <div>
            <div className="row">
              <h1 style={{ margin: 0, fontSize: "24px" }}>{trip.title}</h1>
              <Badge>{trip.code}</Badge>
              {trip.destination && trip.destination !== "TBD" && (
                <Badge tone="success">{trip.destination}</Badge>
              )}
            </div>
            <p className="muted" style={{ margin: "6px 0 0", fontSize: "14px" }}>
              Organizer: {trip.organizer} · {trip.members.length} {t.members} · Budget: ₹
              {trip.budgetPerPerson.toLocaleString("en-IN")}/person
            </p>
          </div>
          <div className="row">
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              style={{ width: "auto", margin: 0, padding: "6px 10px" }}
            >
              <option value="en">EN</option>
              <option value="hi">हिन्दी</option>
              <option value="te">తెలుగు</option>
            </select>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
            >
              {t.invite}
            </a>
          </div>
        </div>

        <div
          className="row"
          style={{
            marginTop: "16px",
            paddingTop: "12px",
            borderTop: "1px solid var(--border)",
          }}
        >
          {tabs.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={tab === item.id ? "primary" : "secondary"}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </Card>

      {tab === "overview" && (
        <div className="grid-2">
          <Card>
            <h3 style={{ marginTop: 0 }}>
              {t.members} ({trip.members.length})
            </h3>
            {trip.members.map((m) => (
              <div
                key={m.id}
                className="between"
                style={{
                  padding: "8px 0",
                  borderBottom: "1px solid var(--border)",
                  fontSize: "14px",
                }}
              >
                <span>
                  <strong>{m.name}</strong>
                  <span className="muted"> · {m.phone}</span>
                </span>
                <Badge tone={m.role === "organizer" ? "brand" : "muted"}>
                  {m.role}
                </Badge>
              </div>
            ))}
            <div style={{ marginTop: "14px" }}>
              <Link href={`/join/${trip.code}`} className="btn btn-secondary btn-sm">
                + Add / Join Member
              </Link>
            </div>
          </Card>

          <Card>
            <h3 style={{ marginTop: 0 }}>Quick Summary</h3>
            <p className="muted" style={{ fontSize: "14px" }}>
              Destination: <strong>{trip.destination}</strong>
            </p>
            <p className="muted" style={{ fontSize: "14px" }}>
              Itinerary Activities: <strong>{trip.itinerary.length}</strong>
            </p>
            <p className="muted" style={{ fontSize: "14px" }}>
              Recorded Expenses: <strong>{trip.expenses.length}</strong>
            </p>
            <p className="muted" style={{ fontSize: "14px" }}>
              Bookings Saved: <strong>{trip.bookings.length}</strong>
            </p>
          </Card>
        </div>
      )}

      {tab === "preferences" && <PreferencesTab trip={trip} onRefresh={fetchTrip} />}
      {tab === "poll" && <DestinationsPollTab trip={trip} onRefresh={fetchTrip} />}
      {tab === "payments" && <PaymentsTab trip={trip} onRefresh={fetchTrip} />}
      {tab === "itinerary" && <ItineraryTab trip={trip} onRefresh={fetchTrip} />}
      {tab === "expenses" && <ExpensesTab trip={trip} onRefresh={fetchTrip} />}
      {tab === "bookings" && <BookingsChecklistTab trip={trip} onRefresh={fetchTrip} />}
    </main>
  );
}
