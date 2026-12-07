"use client";

import { useState } from "react";
import { Button, Card, Input, Select, Badge, ProgressBar } from "../ui";

const CANDIDATE_DATES = [
  "2026-07-10",
  "2026-07-11",
  "2026-07-12",
  "2026-07-13",
  "2026-07-14",
];

export default function PreferencesTab({ trip, onRefresh }) {
  const [name, setName] = useState(trip.members[0]?.name || "");
  const [budget, setBudget] = useState(trip.budgetPerPerson || 12000);
  const [mood, setMood] = useState("Beach & Chill");
  const [dates, setDates] = useState(["2026-07-10", "2026-07-11", "2026-07-12"]);
  const [saving, setSaving] = useState(false);

  function toggleDate(d) {
    setDates((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch(`/api/trips/${trip.code}/preferences`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, budget, mood, availableDates: dates }),
      });
      await onRefresh();
    } finally {
      setSaving(false);
    }
  }

  // Compute overlap locally from trip.preferences
  const overlapMap = {};
  for (const p of trip.preferences || []) {
    for (const d of p.availableDates || []) {
      overlapMap[d] = (overlapMap[d] || 0) + 1;
    }
  }
  const totalMembers = Math.max(1, trip.members.length);

  return (
    <div className="grid-2">
      <Card>
        <h3 style={{ marginTop: 0 }}>Your Preferences</h3>
        <form onSubmit={handleSave}>
          <Input
            id="pref-name"
            label="Member Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label htmlFor="pref-budget">
            Max Budget: ₹{Number(budget).toLocaleString("en-IN")}
          </label>
          <input
            id="pref-budget"
            type="range"
            min="4000"
            max="30000"
            step="500"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
          />
          <Select
            id="pref-mood"
            label="Trip Vibe"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          >
            <option>Beach & Chill</option>
            <option>Adventure</option>
            <option>Cafe & Culture</option>
            <option>Mountains & Trek</option>
          </Select>

          <label>Available Dates</label>
          <div className="row" style={{ margin: "8px 0 16px" }}>
            {CANDIDATE_DATES.map((d) => {
              const active = dates.includes(d);
              return (
                <button
                  type="button"
                  key={d}
                  onClick={() => toggleDate(d)}
                  className={`btn btn-sm ${active ? "" : "btn-secondary"}`}
                >
                  {d.slice(5)}
                </button>
              );
            })}
          </div>

          <Button type="submit" disabled={saving} style={{ width: "100%" }}>
            {saving ? "Saving..." : "Save Preferences"}
          </Button>
        </form>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Date Overlap Heatmap</h3>
        <p className="muted" style={{ fontSize: "13px" }}>
          Best dates where most of the {trip.members.length} members are free:
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {CANDIDATE_DATES.map((d) => {
            const count = overlapMap[d] || 0;
            return (
              <div key={d}>
                <div className="between" style={{ marginBottom: "4px", fontSize: "14px" }}>
                  <strong>{d}</strong>
                  <Badge tone={count === totalMembers ? "success" : "brand"}>
                    {count}/{totalMembers} free
                  </Badge>
                </div>
                <ProgressBar value={count} max={totalMembers} />
              </div>
            );
          })}
        </div>

        <h4 style={{ marginBottom: "8px", marginTop: "20px" }}>Group Responses</h4>
        {(trip.preferences || []).map((p) => (
          <div
            key={p.name}
            className="between"
            style={{
              padding: "8px 0",
              borderBottom: "1px solid var(--border)",
              fontSize: "13px",
            }}
          >
            <span>
              <strong>{p.name}</strong> · {p.mood}
            </span>
            <span className="muted">₹{p.budget.toLocaleString("en-IN")}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
