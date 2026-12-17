"use client";
import { useSyncExternalStore } from "react";

function subscribe(tick: () => void) {
  const id = window.setInterval(tick, 15_000);
  return () => window.clearInterval(id);
}

/* "Sat 14:32" in India Standard Time, so the snapshot only changes once a minute. */
function snapshot() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

function mood(day: string, hour: number) {
  if (hour < 7 || hour >= 23) return "Night here. Email is best.";
  if (day === "Sat" || day === "Sun") return "Weekend here.";
  if (hour >= 9 && hour < 18) return "Working hours here.";
  return hour < 9 ? "Early morning here." : "Evening here.";
}

/* A small live clock set to New Delhi, so visitors elsewhere know what time it is for me. */
export default function DelhiClock() {
  const now = useSyncExternalStore(subscribe, snapshot, () => null);
  const match = now?.match(/^(\w+),? (\d{2}):(\d{2})$/);
  const day = match?.[1] ?? "";
  const hour = match ? Number(match[2]) : 0;
  const minute = match ? Number(match[3]) : 0;

  return (
    <p className="clock">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18" />
        <line x1="20" y1="20" x2="20" y2="10.5" style={{ rotate: `${(hour % 12) * 30 + minute / 2}deg` }} />
        <line x1="20" y1="20" x2="20" y2="6" style={{ rotate: `${minute * 6}deg` }} />
      </svg>
      <span>
        <strong>{match ? `${match[2]}:${match[3]}` : "New Delhi"}</strong> {match ? "in New Delhi" : "time"}
        <small>{match ? mood(day, hour) : "India Standard Time"}</small>
      </span>
    </p>
  );
}
