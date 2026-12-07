"use client";

import { useState } from "react";
import { Button, Card, Badge, ProgressBar } from "../ui";

export default function PaymentsTab({ trip, onRefresh }) {
  const [payingId, setPayingId] = useState(null);

  const totalExpected = trip.payments.reduce((s, p) => s + p.amount, 0);
  const totalCollected = trip.payments
    .filter((p) => p.status === "paid")
    .reduce((s, p) => s + p.amount, 0);

  async function markPaid(paymentId) {
    setPayingId(paymentId);
    try {
      await fetch(`/api/trips/${trip.code}/payments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentId }),
      });
      await onRefresh();
    } finally {
      setPayingId(null);
    }
  }

  return (
    <div>
      <Card>
        <div className="between" style={{ marginBottom: "8px" }}>
          <div>
            <h3 style={{ margin: 0 }}>Trip Pool Collection</h3>
            <p className="muted" style={{ margin: "4px 0 0", fontSize: "13px" }}>
              ₹{totalCollected.toLocaleString("en-IN")} collected of ₹
              {totalExpected.toLocaleString("en-IN")}
            </p>
          </div>
          <Badge tone={totalCollected === totalExpected ? "success" : "brand"}>
            {Math.round((totalCollected / Math.max(1, totalExpected)) * 100)}% Collected
          </Badge>
        </div>
        <ProgressBar value={totalCollected} max={Math.max(1, totalExpected)} />
      </Card>

      <Card>
        <h3 style={{ marginTop: 0 }}>Member Payments</h3>
        {trip.payments.map((p) => {
          const upiLink = `upi://pay?pa=tripsync@upi&pn=${encodeURIComponent(
            trip.organizer
          )}&am=${p.amount}&cu=INR&tn=${encodeURIComponent(trip.title)}`;
          return (
            <div
              key={p.id}
              className="between"
              style={{
                padding: "12px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <div>
                <strong>{p.name}</strong>
                <div className="muted" style={{ fontSize: "13px" }}>
                  ₹{p.amount.toLocaleString("en-IN")}
                  {p.upiRef ? ` · Ref: ${p.upiRef}` : ""}
                </div>
              </div>
              <div className="row">
                <Badge tone={p.status === "paid" ? "success" : "accent"}>
                  {p.status === "paid" ? "Paid" : "Pending"}
                </Badge>
                {p.status !== "paid" && (
                  <>
                    <a href={upiLink} className="btn btn-secondary btn-sm">
                      UPI App
                    </a>
                    <Button
                      size="sm"
                      disabled={payingId === p.id}
                      onClick={() => markPaid(p.id)}
                    >
                      {payingId === p.id ? "Processing..." : "Pay Now"}
                    </Button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
