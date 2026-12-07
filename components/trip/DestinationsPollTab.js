"use client";

import { useState } from "react";
import { Button, Card, Badge, ProgressBar } from "../ui";

export default function DestinationsPollTab({ trip, onRefresh }) {
  const [voter, setVoter] = useState(trip.members[0]?.id || "m1");
  const [busy, setBusy] = useState(false);

  const totalVotes = trip.poll.options.reduce((acc, o) => acc + o.votes.length, 0);

  async function vote(optionId) {
    setBusy(true);
    try {
      await fetch(`/api/trips/${trip.code}/poll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionId, voterId: voter }),
      });
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  async function lockWinner() {
    setBusy(true);
    try {
      await fetch(`/api/trips/${trip.code}/poll`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "lock" }),
      });
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <Card>
        <div className="between">
          <div>
            <h3 style={{ margin: 0 }}>{trip.poll.question}</h3>
            <p className="muted" style={{ margin: "4px 0 0", fontSize: "13px" }}>
              Budget target: ₹{trip.budgetPerPerson.toLocaleString("en-IN")} / person
            </p>
          </div>
          {trip.poll.lockedWinner ? (
            <Badge tone="success">Winner: {trip.poll.lockedWinner}</Badge>
          ) : (
            <Button size="sm" onClick={lockWinner} disabled={busy}>
              Lock Winner
            </Button>
          )}
        </div>

        <div style={{ marginTop: "14px" }}>
          <label htmlFor="voter-select">Voting as</label>
          <select
            id="voter-select"
            value={voter}
            onChange={(e) => setVoter(e.target.value)}
            style={{ maxWidth: "240px" }}
          >
            {trip.members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <div className="grid-3">
        {trip.poll.options.map((opt) => {
          const fitsBudget = opt.costEstimate <= trip.budgetPerPerson;
          const voted = opt.votes.includes(voter);
          return (
            <Card key={opt.id}>
              <div className="between" style={{ marginBottom: "8px" }}>
                <h4 style={{ margin: 0 }}>{opt.label}</h4>
                <Badge tone={fitsBudget ? "success" : "accent"}>
                  {fitsBudget ? "Within Budget" : "Stretch"}
                </Badge>
              </div>
              <p className="muted" style={{ fontSize: "13px", margin: "4px 0 12px" }}>
                Est. ₹{opt.costEstimate.toLocaleString("en-IN")} / person
              </p>
              <ProgressBar value={opt.votes.length} max={Math.max(1, totalVotes)} />
              <div className="between" style={{ marginTop: "10px" }}>
                <span className="muted" style={{ fontSize: "13px" }}>
                  {opt.votes.length} vote{opt.votes.length === 1 ? "" : "s"}
                </span>
                <Button
                  size="sm"
                  variant={voted ? "secondary" : "primary"}
                  disabled={busy || Boolean(trip.poll.lockedWinner)}
                  onClick={() => vote(opt.id)}
                >
                  {voted ? "Voted ✓" : "Vote"}
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
