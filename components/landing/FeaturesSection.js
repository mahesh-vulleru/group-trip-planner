"use client";

import { Card, Badge } from "../ui";

const FEATURES = [
  {
    icon: "🤝",
    tag: "Group Benefits",
    title: "Aligned From Day One",
    desc: "Everyone shares their budget, vibe, and available dates in one place—no more lost messages.",
  },
  {
    icon: "🗳️",
    tag: "Voting & Polls",
    title: "Democratic Destination Polls",
    desc: "Compare destinations with per-person cost estimates and lock the winning spot with live votes.",
  },
  {
    icon: "💰",
    tag: "Shared Budgets",
    title: "Transparent Group Budgets",
    desc: "Track group expenses in real time and get minimized who-owes-whom settle-up transfers.",
  },
  {
    icon: "🗓️",
    tag: "Itinerary",
    title: "Day-by-Day Itinerary",
    desc: "Auto-draft your schedule, add activities together, and upvote the best spots to visit.",
  },
  {
    icon: "⚡",
    tag: "UPI Payments",
    title: "Instant UPI Pool Tracker",
    desc: "Collect advance pool contributions via UPI intent links and see who has paid at a glance.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" style={{ padding: "36px 0 24px" }}>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <Badge>Why TripSync</Badge>
        <h2 style={{ fontSize: "28px", margin: "10px 0 8px" }}>
          Everything your group needs to go from chat to takeoff
        </h2>
        <p className="muted" style={{ maxWidth: "560px", margin: "0 auto" }}>
          Built for friend groups: democratic decisions, transparent money, and zero spreadsheets.
        </p>
      </div>

      <div className="grid-3">
        {FEATURES.map((f, idx) => (
          <Card
            key={f.title}
            className="feature-card anim-fade-slide"
            style={{ animationDelay: `${0.08 * (idx + 1)}s` }}
          >
            <div style={{ fontSize: "28px", marginBottom: "8px" }}>{f.icon}</div>
            <Badge tone="muted">{f.tag}</Badge>
            <h3 style={{ margin: "10px 0 6px", fontSize: "18px" }}>{f.title}</h3>
            <p className="muted" style={{ margin: 0, fontSize: "14px" }}>
              {f.desc}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
