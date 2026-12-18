"use client";
import { useState } from "react";
import { gates } from "./gates";

const LIMIT = 40;

/* A tile you can keep count on. Each tap draws one pen stroke; every fifth is the slash. */
export default function TapTally() {
  const [count, setCount] = useState(3);

  function add() {
    setCount((c) => (c >= LIMIT ? 0 : c + 1));
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(8);
  }

  const gateCount = Math.ceil(count / 5);

  return (
    <div className="tile tile-ink b-tap">
      <button type="button" className="tile-btn" onClick={add} aria-label={`Add a tally mark. ${count} so far.`}>
        <span>
          <span className="tile-label" style={{ display: "block" }}>Keep count</span>
          <span className="b-sub" style={{ display: "block" }} aria-live="polite">
            {count === 0 ? "Clean page. Tap to start." : count >= LIMIT ? `${count}. Tap for a clean page.` : `${count} so far. Tap to add one.`}
          </span>
        </span>
        <span className="tap-marks" aria-hidden="true">
          {Array.from({ length: gateCount }, (_, g) => {
            const strokes = Math.min(5, count - g * 5);
            return (
              <svg key={g} viewBox="0 0 22 26">
                {gates[g % gates.length].slice(0, strokes).map((d, s) => (
                  <path key={s} d={d} pathLength={1} className={g * 5 + s === count - 1 ? "draw" : undefined} />
                ))}
              </svg>
            );
          })}
        </span>
      </button>
    </div>
  );
}
