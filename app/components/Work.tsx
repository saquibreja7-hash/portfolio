"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { caseStudies } from "../work/case-studies";

export default function Work() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="work" style={{ background: "var(--bg)", padding: "110px 60px" }} ref={ref}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <motion.div className="section-head" initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
          <div>
            <span className="section-pill">Case studies</span>
            <h2>Selected work</h2>
          </div>
          <p>Six case studies across events, policy coordination, outreach, communications, and product building. Each shows role, audience, outputs, and proof.</p>
        </motion.div>

        <div className="work-grid">
          {caseStudies.map((cs, i) => (
            <motion.article
              key={cs.slug}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="work-card"
            >
              <Link href={`/work/${cs.slug}`} className="work-image">
                <Image
                  src={cs.image}
                  alt={`${cs.title} preview`}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
                <span className="work-open" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
              <div className="work-body">
                <span>{cs.category}</span>
                <h3>
                  <Link href={`/work/${cs.slug}`}>{cs.title}</Link>
                </h3>
                <p className="work-proof">{cs.proof}</p>
                <Link href={`/work/${cs.slug}`} className="work-cta">Read case study →</Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <style>{`
        .section-head {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(280px, 420px);
          gap: 48px;
          align-items: end;
          margin-bottom: 42px;
        }
        .section-pill {
          display: inline-flex;
          align-items: center;
          min-height: 34px;
          border: 1px solid var(--hairline);
          border-radius: 999px;
          padding: 0 18px;
          color: var(--dark);
          font-size: 13px;
          font-weight: 700;
          background: var(--card);
          margin-bottom: 20px;
        }
        .section-head h2 {
          font-size: clamp(26px, 3.5vw, 36px);
          line-height: 1.2;
          letter-spacing: -0.03em;
          font-weight: 800;
          color: var(--dark);
        }
        .section-head p {
          color: var(--muted);
          font-size: 17px;
          line-height: 1.55;
        }
        .work-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 20px;
        }
        .work-card {
          border: 1px solid var(--hairline);
          border-radius: 16px;
          background: var(--card);
          overflow: hidden;
          box-shadow: 0 8px 32px var(--shadow);
          display: flex;
          flex-direction: column;
        }
        .work-image {
          position: relative;
          aspect-ratio: 3 / 2;
          background: var(--bg-warm);
          overflow: hidden;
          flex-shrink: 0;
          display: block;
        }
        .work-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .work-card:hover .work-image img {
          transform: scale(1.04);
        }
        .work-open {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: rgba(255,255,255,0.86);
          color: var(--dark);
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(8px);
        }
        .work-body {
          padding: 20px 24px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .work-body > span {
          display: inline-block;
          color: var(--teal);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 10px;
        }
        .work-body h3 {
          color: var(--dark);
          font-size: 20px;
          line-height: 1.2;
          letter-spacing: -0.03em;
          font-weight: 800;
          margin-bottom: 8px;
        }
        .work-body h3 a {
          color: inherit;
          text-decoration: none;
        }
        .work-proof {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 18px;
          flex: 1;
        }
        .work-cta {
          color: var(--teal);
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }
        @media (max-width: 900px) {
          .work-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .section-head,
          .work-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
