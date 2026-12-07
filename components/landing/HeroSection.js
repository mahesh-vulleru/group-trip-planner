"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge, Button } from "../ui";

export default function HeroSection() {
  const [code, setCode] = useState("");
  const router = useRouter();

  function handleJoin(e) {
    e.preventDefault();
    if (!code.trim()) return;
    router.push(`/trip/${code.trim().toUpperCase()}`);
  }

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
      <div className="anim-fade-slide">
        <Badge>Group Travel Made Effortless</Badge>
        <h1
          className="anim-fade-slide anim-delay-1"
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
          className="muted anim-fade-slide anim-delay-2"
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

        <div className="row" style={{ marginBottom: "16px" }}>
          <Link href="/create" className="btn cta-lift">
            + Create Trip
          </Link>
          <Link href="/trip/GOA2026" className="btn btn-secondary cta-lift">
            Explore Demo (GOA2026)
          </Link>
        </div>

        <form
          onSubmit={handleJoin}
          className="row"
          style={{ alignItems: "stretch", maxWidth: "380px" }}
        >
          <input
            aria-label="Join with invite code"
            placeholder="Enter invite code (e.g. GOA2026)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ flex: 1, margin: 0 }}
          />
          <Button type="submit" variant="secondary" className="cta-lift">
            Join With Code
          </Button>
        </form>
      </div>

      <div className="anim-image-reveal">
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
