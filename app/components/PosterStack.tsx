"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./icons";

const posters = [
  { src: "/gallery/16days-activism.png", alt: "16 Days of Activism campaign post" },
  { src: "/gallery/annual-report.png", alt: "Annual report cover" },
  { src: "/gallery/csr-news.png", alt: "CSR news post" },
  { src: "/gallery/gender-philosophy.png", alt: "Gender philosophy poster" },
  { src: "/gallery/awareness-post.png", alt: "Awareness campaign post" },
];

/* A fanned stack of real design samples. Tap the stack to send the top one to the back. */
export default function PosterStack() {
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
        <p className="tile-label">Design samples</p>
        <p className="b-sub">Tap to flip.</p>
        <Link href="/#samples" className="b-more">
          All 950+ <Arrow />
        </Link>
      </div>
      <button type="button" className="stack" onClick={flip} aria-label={`Next sample. Showing ${posters[top].alt}.`}>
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
