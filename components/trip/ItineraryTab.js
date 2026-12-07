"use client";

import { useState } from "react";
import { Button, Card, Input, Badge, Modal } from "../ui";

export default function ItineraryTab({ trip, onRefresh }) {
  const [open, setOpen] = useState(false);
  const [day, setDay] = useState("1");
  const [time, setTime] = useState("10:00 AM");
  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState("");
  const [busy, setBusy] = useState(false);

  async function addActivity(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await fetch(`/api/trips/${trip.code}/itinerary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ day: Number(day), time, title, notes }),
      });
      setTitle("");
      setNotes("");
      setOpen(false);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  async function upvote(itemId) {
    await fetch(`/api/trips/${trip.code}/itinerary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "upvote", itemId }),
    });
    await onRefresh();
  }

  async function generateDraft() {
    setBusy(true);
    try {
      await fetch(`/api/trips/${trip.code}/itinerary`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate" }),
      });
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  const sorted = [...(trip.itinerary || [])].sort((a, b) => a.day - b.day);

  return (
    <div>
      <Card>
        <div className="between">
          <div>
            <h3 style={{ margin: 0 }}>Day-by-Day Itinerary</h3>
            <p className="muted" style={{ margin: "4px 0 0", fontSize: "13px" }}>
              Plan activities together and upvote favorites.
            </p>
          </div>
          <div className="row">
            <Button variant="secondary" size="sm" onClick={generateDraft} disabled={busy}>
              Auto-Draft
            </Button>
            <Button size="sm" onClick={() => setOpen(true)}>
              + Add Activity
            </Button>
          </div>
        </div>
      </Card>

      {sorted.length === 0 ? (
        <Card>
          <p className="muted" style={{ textAlign: "center", margin: "12px 0" }}>
            No activities yet. Click &quot;Auto-Draft&quot; or &quot;+ Add Activity&quot; to start!
          </p>
        </Card>
      ) : (
        sorted.map((item) => (
          <Card key={item.id}>
            <div className="between">
              <div className="row">
                <Badge>Day {item.day}</Badge>
                <span className="muted" style={{ fontSize: "13px" }}>
                  {item.time}
                </span>
              </div>
              <Button variant="secondary" size="sm" onClick={() => upvote(item.id)}>
                👍 {item.votes || 0}
              </Button>
            </div>
            <h4 style={{ margin: "10px 0 4px" }}>{item.title}</h4>
            {item.notes && (
              <p className="muted" style={{ margin: 0, fontSize: "13px" }}>
                {item.notes}
              </p>
            )}
          </Card>
        ))
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add Activity">
        <form onSubmit={addActivity}>
          <div className="grid-2">
            <Input
              id="it-day"
              label="Day #"
              type="number"
              min="1"
              max="14"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
            <Input
              id="it-time"
              label="Time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
          <Input
            id="it-title"
            label="Activity Title"
            placeholder="e.g. Sunset at Chapora Fort"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            id="it-notes"
            label="Notes"
            placeholder="Optional details"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <Button type="submit" disabled={busy} style={{ width: "100%" }}>
            {busy ? "Adding..." : "Add to Itinerary"}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
