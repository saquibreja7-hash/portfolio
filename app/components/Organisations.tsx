"use client";
import { motion } from "framer-motion";

/* Text wordmarks: no third-party logo files needed. */
const orgs = [
  { name: "Centre for Social Research", mark: "CSR", note: "Project Coordinator", style: { fontWeight: 900, letterSpacing: "0.08em" } },
  { name: "Samsung India", mark: "SAMSUNG", note: "Community Brand Ambassador", style: { fontWeight: 800, letterSpacing: "0.14em", fontSize: 15 } },
  { name: "Trust & Safety India Festival", mark: "TASI", note: "Programme Operations", style: { fontWeight: 800, fontStyle: "italic" } },
  { name: "Alliance for Cyber Trust & Safety", mark: "ACTS", note: "Secretariat Operations", style: { fontWeight: 700, letterSpacing: "0.2em" } },
  { name: "StopNCII.org", mark: "StopNCII", note: "Survivor support via CSR", style: { fontWeight: 700 } },
  { name: "Cloudflare for Startups", mark: "Cloudflare", note: "Meri Asmita selected", style: { fontWeight: 600 } },
] as const;

export default function Organisations() {
  return (
    <section id="organisations" className="org-section">
      <div className="org-inner">
        <h2 className="sec-title" style={{ fontSize: "clamp(24px, 3vw, 30px)", fontWeight: 600, textAlign: "center" }}>
          Organisations I&apos;ve Worked With
        </h2>
        <div className="org-grid">
          {orgs.map((o, i) => (
            <motion.div
              key={o.name}
              className="org-tile"
              title={o.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <span className="org-mark" style={o.style}>{o.mark}</span>
              <span className="org-note">
                <span className="org-name">{o.name}</span>
                {o.note}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .org-section { background: var(--surface); padding: 88px 20px; }
        .org-inner { max-width: 1152px; margin: 0 auto; }
        .org-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; margin-top: 36px; }
        .org-tile {
          position: relative; height: 104px; border-radius: 16px; overflow: hidden;
          border: 1px solid var(--hairline); background: var(--card);
          display: flex; align-items: center; justify-content: center; text-align: center;
          transition: border-color 0.25s ease, transform 0.25s ease;
        }
        .org-tile:hover { border-color: var(--sun); transform: translateY(-3px); }
        .org-mark { font-size: 19px; color: var(--light-text); transition: opacity 0.25s ease; }
        .org-note {
          position: absolute; inset: 0; padding: 10px;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
          background: var(--sun); color: var(--on-color); font-size: 12px;
          opacity: 0; transition: opacity 0.25s ease;
        }
        .org-name { font-weight: 700; font-size: 13px; line-height: 1.25; }
        .org-tile:hover .org-note { opacity: 1; }
        @media (max-width: 1024px) { .org-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (max-width: 520px) { .org-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (hover: none) {
          .org-tile { flex-direction: column; gap: 6px; height: auto; min-height: 104px; padding: 14px 8px; }
          .org-note { position: static; opacity: 1; background: none; color: var(--muted); padding: 0; font-size: 11px; }
          .org-name { display: none; }
        }
      `}</style>
    </section>
  );
}
