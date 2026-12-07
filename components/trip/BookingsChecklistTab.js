"use client";

import { useState } from "react";
import { Button, Card, Input, Select, Badge } from "../ui";

export default function BookingsChecklistTab({ trip, onRefresh }) {
  const [item, setItem] = useState("");
  const [assignedTo, setAssignedTo] = useState(trip.members[0]?.name || "");
  const [provider, setProvider] = useState("");
  const [bkType, setBkType] = useState("Stay");
  const [refCode, setRefCode] = useState("");

  async function addPacking(e) {
    e.preventDefault();
    if (!item.trim()) return;
    await fetch(`/api/trips/${trip.code}/checklist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ item, assignedTo }),
    });
    setItem("");
    await onRefresh();
  }

  async function togglePacking(itemId) {
    await fetch(`/api/trips/${trip.code}/checklist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle", itemId }),
    });
    await onRefresh();
  }

  async function addBooking(e) {
    e.preventDefault();
    if (!provider.trim()) return;
    await fetch(`/api/trips/${trip.code}/checklist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "booking", type: bkType, provider, ref: refCode }),
    });
    setProvider("");
    setRefCode("");
    await onRefresh();
  }

  return (
    <div className="grid-2">
      <Card>
        <h3 style={{ marginTop: 0 }}>Bookings & Tickets Vault</h3>
        {(trip.bookings || []).map((b) => (
          <div
            key={b.id}
            className="between"
            style={{
              padding: "10px 0",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <div>
              <strong>{b.provider}</strong>
              <div className="muted" style={{ fontSize: "12px" }}>
                {b.type} · Ref: {b.ref}
              </div>
            </div>
            <Badge tone="success">{b.status}</Badge>
          </div>
        ))}

        <form onSubmit={addBooking} style={{ marginTop: "16px" }}>
          <Select
            id="bk-type"
            label="Booking Type"
            value={bkType}
            onChange={(e) => setBkType(e.target.value)}
          >
            <option>Stay</option>
            <option>Bus</option>
            <option>Train</option>
            <option>Flight</option>
          </Select>
          <Input
            id="bk-provider"
            label="Provider / Hotel Name"
            placeholder="e.g. Zostel Goa"
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            required
          />
          <Input
            id="bk-ref"
            label="Confirmation Reference"
            placeholder="e.g. ZOS-7721"
            value={refCode}
            onChange={(e) => setRefCode(e.target.value)}
          />
          <Button type="submit" size="sm" style={{ width: "100%" }}>
            Save Booking
          </Button>
        </form>
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Shared Packing Checklist</h3>
        {(trip.packing || []).map((p) => (
          <div
            key={p.id}
            className="between"
            style={{
              padding: "8px 0",
              borderBottom: "1px solid var(--border)",
            }}
          >
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                margin: 0,
                textDecoration: p.packed ? "line-through" : "none",
                color: p.packed ? "var(--muted)" : "var(--text)",
              }}
            >
              <input
                type="checkbox"
                checked={p.packed}
                onChange={() => togglePacking(p.id)}
                style={{ width: "auto", margin: 0 }}
              />
              <span>{p.item}</span>
            </label>
            <Badge tone="muted">{p.assignedTo}</Badge>
          </div>
        ))}

        <form onSubmit={addPacking} style={{ marginTop: "16px" }}>
          <Input
            id="pk-item"
            label="Add Item"
            placeholder="e.g. GoPro & charger"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            required
          />
          <Select
            id="pk-assign"
            label="Assign To"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
          >
            {trip.members.map((m) => (
              <option key={m.id} value={m.name}>
                {m.name}
              </option>
            ))}
          </Select>
          <Button type="submit" size="sm" style={{ width: "100%" }}>
            + Add to Checklist
          </Button>
        </form>
      </Card>
    </div>
  );
}
