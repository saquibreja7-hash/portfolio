"use client";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { caseStudies, type CaseStudy } from "../work/case-studies";

/* Timeline chapters. Each slug must exist in case-studies.ts. */
const chapters: { label: string; slugs: string[] }[] = [
  { label: "Trust & Safety", slugs: ["tasi-2026", "acts-secretariat", "grosafe-india", "stop-ncii"] },
  { label: "Products I built", slugs: ["meri-asmita", "lets-love"] },
  { label: "Comms & Community", slugs: ["csr-communications", "samsung-members"] },
];

const bySlug = new Map(caseStudies.map((cs) => [cs.slug, cs]));

function TimelineCard({ cs, side }: { cs: CaseStudy; side: "left" | "right" }) {
  return (
    <div className={`tl-row tl-${side}`}>
      <span className="tl-dot" aria-hidden="true" />
      <motion.article
        className="tl-card"
        initial={{ opacity: 0, x: side === "left" ? -30 : 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
      >
        <Link href={`/work/${cs.slug}`} className="tl-link">
          <div className="tl-img">
            <Image
              src={cs.image}
              alt={`${cs.title} preview`}
              fill
              sizes="(max-width: 760px) 90vw, 400px"
              style={{ objectFit: "cover" }}
            />
          </div>
          <span className="tl-cat">{cs.category}</span>
          <h3 className="font-display">{cs.title}</h3>
          <p>{cs.proof}</p>
          <span className="tl-more">
            Read case study <ArrowRight size={14} />
          </span>
        </Link>
      </motion.article>
    </div>
  );
}

export default function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  let index = 0;

  return (
    <section id="work" className="tl-section">
      <motion.div
        className="tl-head"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="sec-kicker">The story so far...</span>
        <h2 className="sec-title">Work &amp; Projects</h2>
      </motion.div>

      <div className="tl-track" ref={ref}>
        <div className="tl-line" aria-hidden="true">
          <motion.div className="tl-line-fill" style={{ scaleY: progress }} />
        </div>

        {chapters.map((chapter) => (
          <div key={chapter.label} className="tl-chapter">
            <motion.div
              className="tl-pill font-display"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              {chapter.label}
            </motion.div>
            {chapter.slugs.map((slug) => {
              const cs = bySlug.get(slug);
              if (!cs) return null;
              const side = index++ % 2 === 0 ? "left" : "right";
              return <TimelineCard key={slug} cs={cs} side={side} />;
            })}
          </div>
        ))}

        <p className="tl-end">More to come...</p>
      </div>

      <style>{`
        .tl-section { background: var(--surface); padding: 96px 20px 80px; }
        .tl-head { text-align: center; margin-bottom: 40px; }
        .tl-track { position: relative; max-width: 960px; margin: 0 auto; }
        .tl-line {
          position: absolute; top: 0; bottom: 40px; left: 50%; width: 4px; margin-left: -2px;
          background: var(--hairline); border-radius: 4px; overflow: hidden;
        }
        .tl-line-fill { width: 100%; height: 100%; background: var(--sun); transform-origin: top; }
        .tl-chapter { position: relative; padding-bottom: 8px; }
        .tl-pill {
          position: relative; z-index: 2; width: fit-content; margin: 0 auto 28px;
          padding: 12px 26px; border-radius: 999px; background: var(--sun); color: var(--on-color);
          font-size: 19px; font-weight: 700; box-shadow: 0 8px 22px rgba(245, 197, 24, 0.35);
        }
        .tl-row { position: relative; display: flex; margin-bottom: 36px; }
        .tl-left { justify-content: flex-start; }
        .tl-right { justify-content: flex-end; }
        .tl-dot {
          position: absolute; top: 50%; left: 50%; z-index: 2;
          width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%;
          background: var(--surface); border: 4px solid var(--sun);
        }
        .tl-card {
          width: calc(50% - 32px);
          background: var(--card); border: 1px solid var(--hairline); border-radius: 20px;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .tl-card:hover { transform: translateY(-4px); box-shadow: 0 16px 36px var(--shadow); }
        .tl-link { display: block; padding: 20px; color: inherit; text-decoration: none; }
        .tl-left .tl-link { text-align: right; }
        .tl-img {
          position: relative; aspect-ratio: 2 / 1; border-radius: 12px; overflow: hidden;
          background: var(--bg-warm); margin-bottom: 18px;
        }
        .tl-img img { transition: transform 0.5s ease; }
        .tl-card:hover .tl-img img { transform: scale(1.04); }
        .tl-cat {
          display: block; font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--amber); margin-bottom: 8px;
        }
        .tl-card h3 { font-size: 21px; font-weight: 700; line-height: 1.25; color: var(--dark); margin-bottom: 8px; }
        .tl-card p { font-size: 15px; line-height: 1.55; color: var(--muted); }
        .tl-more {
          display: inline-flex; align-items: center; gap: 6px; margin-top: 14px;
          font-size: 13px; font-weight: 600; color: var(--teal);
        }
        .tl-card:hover .tl-more svg { transform: translateX(3px); }
        .tl-more svg { transition: transform 0.2s ease; }
        .tl-end { position: relative; z-index: 2; text-align: center; color: var(--muted); padding-top: 12px; background: var(--surface); width: fit-content; margin: 0 auto; padding-left: 12px; padding-right: 12px; }

        @media (max-width: 760px) {
          .tl-line { left: 18px; }
          .tl-dot { left: 18px; top: 40px; }
          .tl-pill { margin-left: 0; font-size: 16px; padding: 10px 20px; }
          .tl-row, .tl-left, .tl-right { justify-content: flex-end; }
          .tl-card { width: calc(100% - 44px); }
          .tl-left .tl-link { text-align: left; }
          .tl-end { margin-left: 0; }
        }
      `}</style>
    </section>
  );
}
