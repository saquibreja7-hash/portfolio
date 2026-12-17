"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

/*
  The portrait breaks out of the top of its tile, and leans a few pixels
  with the pointer so it reads as sitting in front of the panel.
*/
export default function PhotoTile() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tile = ref.current;
    if (!tile) return;
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;

    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        tile.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        tile.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="tile tile-sage b-photo">
      <div className="photo-cut">
        <Image
          src="/photo-cutout.png"
          alt="Saquib Jamil"
          fill
          priority
          sizes="(max-width: 44rem) 100vw, (max-width: 64rem) 33vw, 20rem"
          style={{ objectFit: "cover", objectPosition: "center bottom" }}
        />
      </div>
      <span className="b-place">New Delhi, India</span>
    </div>
  );
}
