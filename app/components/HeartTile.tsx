"use client";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./icons";

/* A nod to Let's Love, the couples app: tap the heart to send some. */
export default function HeartTile() {
  const [taps, setTaps] = useState(0);

  return (
    <div className="tile tile-sun-soft tile-hover b-love">
      <button type="button" onClick={() => setTaps((t) => t + 1)} aria-label={`Send some love. ${taps} sent so far`}>
        <span key={taps} className="b-heart" aria-hidden="true">❤️</span>
        <span className="b-love-count">{taps === 0 ? "tap me" : `${taps} sent`}</span>
      </button>
      <Link href="/work/lets-love" className="b-love-link">
        Let&apos;s Love, live on Google Play <Arrow />
      </Link>
    </div>
  );
}
