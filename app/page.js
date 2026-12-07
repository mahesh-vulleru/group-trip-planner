"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Footer from "../components/Footer";

const BOTTOM_FEATURES = [
  { icon: "👥", label: "Group Planning" },
  { icon: "🗳️", label: "Voting & Polls" },
  { icon: "💰", label: "Shared Budget" },
  { icon: "🗓️", label: "Itinerary" },
  { icon: "⚡", label: "Payments (UPI)" },
];

export default function HomePage() {
  const [showCodeBox, setShowCodeBox] = useState(false);
  const [code, setCode] = useState("");
  const router = useRouter();

  function handleJoin(e) {
    e.preventDefault();
    if (!code.trim()) return;
    router.push(`/trip/${code.trim().toUpperCase()}`);
  }

  return (
    <div style={{ background: "#f8fafc", minHeight: "calc(100vh - 64px)" }}>
      <main style={{ maxWidth: "1120px", padding: "36px 20px 24px" }}>
        {/* Hero Section */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
            alignItems: "center",
            background: "#ffffff",
            borderRadius: "20px",
            padding: "36px",
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div className="anim-fade-slide">
            <h1
              style={{
                fontSize: "clamp(32px, 4.2vw, 46px)",
                lineHeight: 1.12,
                margin: "0 0 16px",
                color: "#1e1b4b",
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              Plan Trips Together with Your Friends
            </h1>
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.6,
                color: "#475569",
                margin: "0 0 28px",
                maxWidth: "460px",
              }}
            >
              Vote, plan, budget, book and travel as a group. All in one place.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
              <Link
                href="/create"
                className="cta-lift"
                style={{
                  background: "#6d28d9",
                  color: "#fff",
                  padding: "12px 22px",
                  borderRadius: "10px",
                  fontWeight: 700,
                  fontSize: "15px",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                Create a Trip →
              </Link>
              <button
                type="button"
                onClick={() => setShowCodeBox((v) => !v)}
                className="cta-lift"
                style={{
                  background: "#ffffff",
                  color: "#6d28d9",
                  border: "1.5px solid #cbd5e1",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  fontWeight: 700,
                  fontSize: "15px",
                }}
              >
                Join with Code
              </button>
            </div>

            {showCodeBox && (
              <form
                onSubmit={handleJoin}
                style={{
                  display: "flex",
                  gap: "8px",
                  marginTop: "16px",
                  maxWidth: "360px",
                }}
              >
                <input
                  aria-label="Invite code"
                  placeholder="Enter code (e.g. GOA2026)"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  style={{ margin: 0, flex: 1 }}
                />
                <button
                  type="submit"
                  style={{ background: "#1e1b4b", padding: "10px 16px", borderRadius: "8px" }}
                >
                  Go
                </button>
              </form>
            )}
          </div>

          <div className="anim-image-reveal">
            <img
              src="/images/travel-hero.svg"
              alt="Friends planning a group trip together"
              style={{
                width: "100%",
                height: "auto",
                borderRadius: "16px",
                boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
                display: "block",
              }}
            />
          </div>
        </section>

        {/* Bottom 5-Feature Bar */}
        <section
          id="features"
          style={{
            marginTop: "24px",
            background: "#ffffff",
            borderRadius: "16px",
            border: "1px solid #e2e8f0",
            padding: "20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
            gap: "12px",
          }}
        >
          {BOTTOM_FEATURES.map((f, idx) => (
            <div
              key={f.label}
              className="feature-card anim-fade-slide"
              style={{
                animationDelay: `${0.07 * (idx + 1)}s`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                padding: "14px 10px",
                borderRadius: "12px",
                border: "1px solid transparent",
              }}
            >
              <span style={{ fontSize: "24px", marginBottom: "8px" }}>{f.icon}</span>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#1e1b4b" }}>
                {f.label}
              </span>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
