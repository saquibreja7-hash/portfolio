"use client";
import { useState } from "react";
import Tally from "./Tally";

const LIMIT = 40;

/* A tile you can keep count on: each tap adds one pen stroke. */
export default function TapCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="tile b-tap">
      <button type="button" onClick={() => setCount((c) => (c >= LIMIT ? 0 : c + 1))}>
        <span>
          <span className="b-tap-count" aria-live="polite">
            {count === 0 ? "Keep count" : `${count} so far`}
          </span>
          <span className="b-tap-hint" style={{ display: "block" }}>
            {count === 0 ? "Tap to add a mark." : count >= LIMIT ? "Page full. Tap to start again." : "Tap again."}
          </span>
        </span>
        <Tally count={count} seed={3} />
      </button>
    </div>
  );
}
