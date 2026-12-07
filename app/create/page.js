"use client";
import { useState } from "react";

// Starter screen for PR 21. The API call is added in PR 16 and wired here.
export default function CreateTrip() {
  const [name, setName] = useState("");
  const [month, setMonth] = useState("");
  const [size, setSize] = useState(5);

  return (
    <main>
      <h1>Create a trip</h1>
      <div className="card">
        <label>Trip name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Goa with the gang" />
        <label>Rough month</label>
        <input value={month} onChange={(e) => setMonth(e.target.value)} placeholder="January" />
        <label>Group size</label>
        <input type="number" min="2" value={size} onChange={(e) => setSize(e.target.value)} />
        <button onClick={() => alert("Hook up POST /trips (PR 16, PR 21)")}>Get invite link</button>
      </div>
    </main>
  );
}
