"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const roleTypes = [
  {
    label: "Operations, programmes & trust and safety",
    links: [
      { text: "TASI 2026", href: "/work/tasi-2026" },
      { text: "ACTS Secretariat", href: "/work/acts-secretariat" },
      { text: "GroSafe India", href: "/work/grosafe-india" },
      { text: "StopNCII Support", href: "/work/stop-ncii" },
      { text: "Operations Resume", href: "/Saquib_Jamil_Operations_Resume.pdf" },
    ],
  },
  {
    label: "Product & community operations",
    links: [
      { text: "Meri Asmita", href: "/work/meri-asmita" },
      { text: "Let's Love", href: "/work/lets-love" },
      { text: "Samsung Members", href: "/work/samsung-members" },
      { text: "Product Portfolio", href: "/#work" },
    ],
  },
  {
    label: "Policy & stakeholder coordination",
    links: [
      { text: "ACTS Secretariat", href: "/work/acts-secretariat" },
      { text: "TASI 2026", href: "/work/tasi-2026" },
      { text: "Impact & Reports", href: "/gallery/impact-reports" },
      { text: "Trust & Safety Writing", href: "/blog" },
    ],
  },
  {
    label: "Communications & editorial",
    links: [
      { text: "CSR Communications", href: "/work/csr-communications" },
      { text: "Social Media Content", href: "/gallery/social-media-content" },
      { text: "Writing Samples", href: "/gallery/writing-samples" },
      { text: "Impact & Reports", href: "/gallery/impact-reports" },
    ],
  },
];

export default function HiringTeams() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="hiring" ref={ref} style={{ background: "var(--bg)", padding: "90px 60px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 36 }}>
          <span style={{ display: "inline-flex", alignItems: "center", minHeight: 34, border: "1px solid var(--hairline)", borderRadius: 999, padding: "0 18px", color: "var(--dark)", fontSize: 13, fontWeight: 700, background: "var(--card)", marginBottom: 20 }}>
            For hiring teams
          </span>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 36px)", lineHeight: 1.2, letterSpacing: "-0.03em", fontWeight: 800, color: "var(--dark)", marginBottom: 12 }}>
            Start with what&apos;s relevant to your role
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6, maxWidth: 560 }}>
            Start with the operating evidence, products, and domain work most relevant to the role you&apos;re hiring for.
          </p>
        </motion.div>

        <div className="hiring-grid">
          {roleTypes.map((role, i) => (
            <motion.div
              key={role.label}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="hiring-card"
            >
              <h3>{role.label}</h3>
              <div>
                {role.links.map((link) => (
                  <Link key={link.text + link.href} href={link.href}>{link.text}</Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .hiring-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }
        .hiring-card {
          border: 1px solid var(--hairline);
          border-radius: 16px;
          background: var(--card);
          padding: 24px 26px;
        }
        .hiring-card h3 {
          font-size: 16px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--dark);
          margin-bottom: 14px;
        }
        .hiring-card > div {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .hiring-card a {
          display: inline-block;
          border: 1px solid var(--hairline);
          border-radius: 999px;
          background: var(--bg);
          color: var(--muted);
          font-size: 12px;
          font-weight: 700;
          padding: 7px 14px;
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s;
        }
        .hiring-card a:hover {
          border-color: var(--teal);
          color: var(--teal);
        }
        @media (max-width: 700px) {
          .hiring-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
