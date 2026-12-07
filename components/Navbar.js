"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/#features", label: "Features" },
    { href: "/trip/GOA2026", label: "Demo Trip" },
  ];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 40,
        background: "rgba(255, 255, 255, 0.85)",
        borderBottom: "1px solid var(--border)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          maxWidth: "1040px",
          margin: "0 auto",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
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
            letterSpacing: "-0.02em",
            color: "#0f172a",
          }}
        >
          <span
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "10px",
              background: "var(--brand)",
              color: "#fff",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            ✈
          </span>
          <span>TripSync</span>
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : !link.href.includes("#") && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  textDecoration: "none",
                  padding: "7px 12px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  fontWeight: 600,
                  background: active ? "var(--brand-soft)" : "transparent",
                  color: active ? "var(--brand-text)" : "#334155",
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/create" className="btn btn-sm cta-lift">
            + Create Trip
          </Link>
        </nav>
      </div>
    </header>
  );
}
