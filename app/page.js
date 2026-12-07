import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Group Trip Planner</h1>
      <p className="muted">Vote on dates, pick a place, pay your share. One link for the whole group.</p>
      <div className="card">
        <Link className="btn" href="/create">Create a trip</Link>
      </div>
    </main>
  );
}
