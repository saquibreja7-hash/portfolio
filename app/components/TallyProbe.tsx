"use client";
import { useState, type PointerEvent, type ReactNode } from "react";

const fmt = new Intl.NumberFormat("en-IN");

/*
  Wraps a block of tally marks. Pointing at (or tapping) a gate says which
  five it stands for, so a field of 2,000 marks can be read as well as seen.
*/
export default function TallyProbe({
  total,
  label,
  unit,
  children,
}: {
  total: number;
  label: string;
  unit: string;
  children: ReactNode;
}) {
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(null);

  function probe(e: PointerEvent<HTMLDivElement>) {
    /* A finger dragging past is scrolling, not pointing. Touch uses taps only. */
    if (e.type === "pointermove" && e.pointerType !== "mouse") return;
    const mark = (e.target as HTMLElement).closest("i");
    if (!mark || !mark.parentElement) return setTip(null);
    const index = Array.prototype.indexOf.call(mark.parentElement.children, mark);
    const from = index * 5 + 1;
    const to = Math.min(total, from + 4);
    const box = e.currentTarget.getBoundingClientRect();
    const m = mark.getBoundingClientRect();
    setTip({
      text: from === to ? `${fmt.format(to)} of ${label} ${unit}` : `${fmt.format(from)} to ${fmt.format(to)} of ${label} ${unit}`,
      x: m.left - box.left + m.width / 2,
      y: m.top - box.top,
    });
  }

  return (
    <div className="probe" onPointerMove={probe} onPointerDown={probe} onPointerLeave={(e) => { if (e.pointerType === "mouse") setTip(null); }}>
      {children}
      {tip && (
        <span className="probe-tip" style={{ left: `clamp(6.75rem, ${tip.x}px, calc(100% - 6.75rem))`, top: tip.y }} aria-hidden="true">
          {tip.text}
        </span>
      )}
    </div>
  );
}
