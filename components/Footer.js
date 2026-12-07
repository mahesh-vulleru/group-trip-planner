import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        marginTop: "48px",
        padding: "28px 16px",
        background: "var(--card)",
      }}
    >
      <div
        className="between"
        style={{
          maxWidth: "1040px",
          margin: "0 auto",
        }}
      >
        <div>
          <strong style={{ fontSize: "16px" }}>✈ TripSync</strong>
          <p className="muted" style={{ margin: "4px 0 0", fontSize: "13px" }}>
            Plan trips with friends: vote, pay, itinerary, and split in one place.
          </p>
        </div>
        <div className="row" style={{ fontSize: "13px" }}>
          <Link href="/create" className="muted" style={{ textDecoration: "none" }}>
            Create Trip
          </Link>
          <Link href="/trip/GOA2026" className="muted" style={{ textDecoration: "none" }}>
            Demo Trip
          </Link>
          <a href="/#features" className="muted" style={{ textDecoration: "none" }}>
            Features
          </a>
        </div>
      </div>
    </footer>
  );
}
