"use client";

import { useEffect, useState } from "react";

export default function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      style={{
        background: "var(--accent)",
        color: "#0f172a",
        textAlign: "center",
        padding: "8px 16px",
        fontSize: "13px",
        fontWeight: 700,
      }}
    >
      You are offline — showing cached trip details. Changes will sync when reconnected.
    </div>
  );
}
