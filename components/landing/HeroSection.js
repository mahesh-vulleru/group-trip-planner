"use client";

import { Badge } from "../ui";

export default function HeroSection() {
  return (
    <section
      style={{
        padding: "28px 0 16px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "28px",
        alignItems: "center",
      }}
    >
      <div>
        <Badge>Group Travel Made Effortless</Badge>
        <h1
          style={{
            fontSize: "clamp(30px, 4.5vw, 44px)",
            lineHeight: 1.15,
            margin: "14px 0 14px",
            letterSpacing: "-0.03em",
          }}
        >
          Plan Trips Together with Your Friends
        </h1>
        <p
          className="muted"
          style={{
            fontSize: "16px",
            lineHeight: 1.6,
            margin: "0 0 24px",
            maxWidth: "480px",
          }}
        >
          Skip the endless WhatsApp threads. Vote on destinations, align on dates,
          collect UPI pool payments, build a shared itinerary, and settle expenses in
          one place.
        </p>
      </div>

      <div>
        <img
          src="/images/travel-hero.svg"
          alt="Friends planning a group trip together"
          style={{
            width: "100%",
            height: "auto",
            borderRadius: "20px",
            boxShadow: "var(--shadow-lg)",
            display: "block",
          }}
        />
      </div>
    </section>
  );
}
