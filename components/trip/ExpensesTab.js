"use client";

import { useState } from "react";
import { Button, Card, Input, Select, Badge } from "../ui";

export default function ExpensesTab({ trip, onRefresh }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState(trip.members[0]?.name || "");
  const [busy, setBusy] = useState(false);

  async function addExpense(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await fetch(`/api/trips/${trip.code}/expenses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          amount: Number(amount),
          paidBy,
          splitAmong: trip.members.map((m) => m.name),
        }),
      });
      setTitle("");
      setAmount("");
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  // Compute settle-up locally for instant display
  const balances = {};
  for (const m of trip.members) balances[m.name] = 0;
  for (const ex of trip.expenses || []) {
    const split = ex.splitAmong?.length ? ex.splitAmong : trip.members.map((m) => m.name);
    const share = ex.amount / split.length;
    balances[ex.paidBy] = (balances[ex.paidBy] || 0) + ex.amount;
    for (const p of split) balances[p] = (balances[p] || 0) - share;
  }
  const debtors = [];
  const creditors = [];
  for (const [name, bal] of Object.entries(balances)) {
    const r = Math.round(bal);
    if (r < -1) debtors.push({ name, amount: -r });
    else if (r > 1) creditors.push({ name, amount: r });
  }
  const transfers = [];
  let i = 0;
  let j = 0;
  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].amount, creditors[j].amount);
    if (pay > 0) transfers.push({ from: debtors[i].name, to: creditors[j].name, amount: pay });
    debtors[i].amount -= pay;
    creditors[j].amount -= pay;
    if (debtors[i].amount === 0) i++;
    if (creditors[j].amount === 0) j++;
  }

  const totalSpent = (trip.expenses || []).reduce((s, e) => s + e.amount, 0);

  return (
    <div className="grid-2">
      <Card>
        <h3 style={{ marginTop: 0 }}>Add Group Expense</h3>
        <form onSubmit={addExpense}>
          <Input
            id="ex-title"
            label="Expense Title"
            placeholder="e.g. Dinner at Thalassa"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            id="ex-amount"
            label="Amount (₹)"
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
          <Select
            id="ex-paid"
            label="Paid By"
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
          >
            {trip.members.map((m) => (
              <option key={m.id} value={m.name}>
                {m.name}
              </option>
            ))}
          </Select>
          <Button type="submit" disabled={busy} style={{ width: "100%" }}>
            {busy ? "Adding..." : "Split Equally & Add"}
          </Button>
        </form>

        <h4 style={{ marginTop: "20px", marginBottom: "8px" }}>
          Expenses (Total: ₹{totalSpent.toLocaleString("en-IN")})
        </h4>
        {(trip.expenses || []).map((ex) => (
          <div
            key={ex.id}
            className="between"
            style={{
              padding: "8px 0",
              borderBottom: "1px solid var(--border)",
              fontSize: "14px",
            }}
          >
            <div>
              <strong>{ex.title}</strong>
              <div className="muted" style={{ fontSize: "12px" }}>
                Paid by {ex.paidBy}
              </div>
            </div>
            <strong>₹{ex.amount.toLocaleString("en-IN")}</strong>
          </div>
        ))}
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Who Owes Whom (Settle-Up)</h3>
        <p className="muted" style={{ fontSize: "13px" }}>
          Minimized transfers to settle all group expenses:
        </p>
        {transfers.length === 0 ? (
          <Badge tone="success">All settled up! 🎉</Badge>
        ) : (
          transfers.map((t, idx) => (
            <div
              key={idx}
              className="between"
              style={{
                padding: "12px",
                marginBottom: "8px",
                borderRadius: "10px",
                background: "var(--card-elevated)",
                border: "1px solid var(--border)",
              }}
            >
              <span>
                <strong>{t.from}</strong> → <strong>{t.to}</strong>
              </span>
              <Badge tone="accent">₹{t.amount.toLocaleString("en-IN")}</Badge>
            </div>
          ))
        )}
      </Card>
    </div>
  );
}
