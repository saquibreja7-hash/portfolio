"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./icons";
import { stack } from "../profile";

const posters = stack.photos;

/* A fanned stack of photos, set in site-data. Tap the stack to send the top one to the back. */
export default function PhotoStack() {
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);

  function flip() {
    if (leaving !== null) return;
    setLeaving(top);
    window.setTimeout(() => {
      setTop((t) => (t + 1) % posters.length);
      setLeaving(null);
    }, 220);
  }

  return (
    <div className="tile b-stack">
      <div className="stack-text">
        <p className="tile-label">{stack.label}</p>
        <p className="b-sub">{stack.hint}</p>
        {stack.more && (
          <Link href={stack.more.href} className="b-more">
            {stack.more.text} <Arrow />
          </Link>
        )}
      </div>
      <button type="button" className="stack" onClick={flip} aria-label={`Next photo. Showing ${posters[top].alt}.`}>
        {posters.map((poster, i) => {
          const depth = (i - top + posters.length) % posters.length;
          return (
            <span
              key={poster.src}
              className={`stack-card ${leaving === i ? "is-leaving" : ""}`}
              style={{ "--d": depth, zIndex: posters.length - depth } as React.CSSProperties}
            >
              <Image src={poster.src} alt="" fill sizes="10rem" style={{ objectFit: "cover" }} />
            </span>
          );
        })}
      </button>
    </div>
  );
}
