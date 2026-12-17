"use client";
import { useState } from "react";
import Tally from "./Tally";

const LIMIT = 30;

/* A tile you can keep count on: each tap adds one pen stroke. */
export default function TapCounter() {
  const [count, setCount] = useState(4);

  return (
    <div className="tile tile-sage tile-hover b-tap">
      <button type="button" onClick={() => setCount((c) => (c >= LIMIT ? 1 : c + 1))} aria-label={`Add a tally mark. ${count} so far`}>
        <Tally count={count} seed={3} />
        <span className="b-tap-title" aria-live="polite">
          {count <= 4 ? "Tap to count!" : count >= LIMIT ? `${count}. Tap to start over` : `${count} and counting`}
        </span>
      </button>
    </div>
  );
}
