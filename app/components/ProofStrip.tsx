"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const evidence = [
  {
    text: "Coordinate programme operations for TASI 2026, a planned national 600+ stakeholder trust and safety convening on 14-15 October in New Delhi.",
    href: "/work/tasi-2026",
  },
  {
    text: "Operate the ACTS secretariat: cadence, action tracking and briefing outputs across 16 member organisations.",
    href: "/work/acts-secretariat",
  },
  {
    text: "Supported 100+ digital-safety sessions across schools and NGOs, reaching 2,000+ students aged 13-17.",
    href: "/work/grosafe-india",
  },
  {
    text: "Built Meri Asmita, selected for Cloudflare for Startups with infrastructure credits for secure deployment.",
    href: "/work/meri-asmita",
  },
  {
    text: "Managed 20+ Samsung Members campaigns and represented community users at 10+ product launches.",
    href: "/work/samsung-members",
  },
  {
    text: "Built and shipped Let's Love, a private couple-space app live on the Play Store with chat, memories, goals, and relationship rituals.",
    href: "/work/lets-love",
  },
  {
    text: "Built and run the official TASI 2026 platform, with registration, ticketing, QR check-in and an admin console; 10,000+ impressions so far.",
    href: "/work/tasi-2026",
  },
];

export default function ProofStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} style={{ background: "var(--surface)", padding: "64px 60px 80px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ fontSize: 11, fontWeight: 900, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--teal)", marginBottom: 22 }}
        >
          Selected operational evidence
        </motion.p>
        <div className="proof-grid">
          {evidence.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.07 }}
            >
              <Link href={item.href} className="proof-item">
                <span className="proof-dot" aria-hidden="true" />
                <p>{item.text}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .proof-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .proof-item {
          display: flex;
          gap: 14px;
          align-items: flex-start;
          border: 1px solid var(--hairline);
          border-radius: 14px;
          background: var(--card);
          padding: 16px 20px;
          text-decoration: none;
          height: 100%;
          transition: border-color 0.2s;
        }
        .proof-item:hover {
          border-color: var(--teal);
        }
        .proof-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--teal);
          flex-shrink: 0;
          margin-top: 7px;
        }
        .proof-item p {
          font-size: 14px;
          line-height: 1.65;
          color: var(--muted);
          margin: 0;
        }
        @media (max-width: 700px) {
          .proof-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
