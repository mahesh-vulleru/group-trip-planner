"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  if (pathname !== "/") {
    return (
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          background: "rgba(255, 255, 255, 0.9)",
          borderBottom: "1px solid var(--border)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "12px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              fontWeight: 800,
              fontSize: "17px",
              color: "#1e1b4b",
            }}
          >
            <span
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "8px",
                background: "#6d28d9",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "15px",
              }}
            >
              ⛰
            </span>
            <span>Group Trip Planner</span>
          </Link>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <Link href="/trip/GOA2026" style={{ textDecoration: "none", fontSize: "14px", fontWeight: 600, color: "#475569" }}>
              Demo Trip
            </Link>
            <Link href="/create" className="btn btn-sm" style={{ background: "#6d28d9" }}>
              + Create Trip
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(255, 255, 255, 0.92)",
        borderBottom: "1px solid #e2e8f0",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
            fontWeight: 800,
            fontSize: "18px",
            color: "#1e1b4b",
          }}
        >
          <span
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "#6d28d9",
              color: "#fff",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            ⛰
          </span>
          <span>Group Trip Planner</span>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/" style={{ textDecoration: "none", fontSize: "14px", fontWeight: 600, color: "#1e1b4b" }}>
            Home
          </Link>
          <a href="#features" style={{ textDecoration: "none", fontSize: "14px", fontWeight: 500, color: "#475569" }}>
            Features
          </a>
          <a href="#features" style={{ textDecoration: "none", fontSize: "14px", fontWeight: 500, color: "#475569" }}>
            How it Works
          </a>
          <Link href="/trip/GOA2026" style={{ textDecoration: "none", fontSize: "14px", fontWeight: 500, color: "#475569" }}>
            Demo
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Link
              href="/trip/GOA2026"
              style={{
                textDecoration: "none",
                padding: "7px 14px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "13px",
                fontWeight: 600,
                color: "#1e293b",
              }}
            >
              Login
            </Link>
            <Link
              href="/create"
              className="cta-lift"
              style={{
                textDecoration: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                background: "#6d28d9",
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
