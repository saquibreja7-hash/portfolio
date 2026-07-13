"use client";

import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { caseStudies } from "../work/case-studies";

export default function Work() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const featuredCaseStudies = caseStudies.filter(
    (caseStudy) => caseStudy.slug !== "csr-communications",
  );

  return (
    <section id="work" className="work-section" ref={ref}>
      <div className="work-container">
        <motion.div
          className="work-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-pill">Selected work</span>
          <h2>Operations case studies</h2>
          <p>
            How I turn complex programmes, stakeholder relationships, community
            needs, and product ideas into clear, repeatable systems.
          </p>
        </motion.div>

        <div className="work-grid">
          {featuredCaseStudies.map((caseStudy, index) => (
            <motion.article
              key={caseStudy.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="work-card"
            >
              <div className="work-image-wrap">
                <Link
                  href={`/work/${caseStudy.slug}`}
                  className="work-image"
                  aria-label={`Read ${caseStudy.title} case study`}
                >
                  <Image
                    src={caseStudy.image}
                    alt={`${caseStudy.title} preview`}
                    fill
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </Link>
              </div>

              <div className="work-body">
                <span className="work-category">{caseStudy.category}</span>
                <h3>
                  <Link href={`/work/${caseStudy.slug}`}>{caseStudy.title}</Link>
                </h3>
                <p className="work-proof">{caseStudy.proof}</p>

                <div className="work-tags" aria-label={`${caseStudy.title} topics`}>
                  {caseStudy.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link href={`/work/${caseStudy.slug}`} className="work-cta">
                  Read case study <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        .work-section {
          background: var(--bg);
          padding: 110px 60px;
        }
        .work-container {
          max-width: 1080px;
          margin: 0 auto;
        }
        .work-heading {
          max-width: 720px;
          margin: 0 auto 54px;
          text-align: center;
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
        .work-heading h2 {
          color: var(--dark);
          font-size: clamp(32px, 4vw, 44px);
          font-weight: 800;
          letter-spacing: -0.035em;
          line-height: 1.12;
          margin-bottom: 16px;
        }
        .work-heading p {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.65;
          max-width: 650px;
          margin: 0 auto;
        }
        .work-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }
        .work-card {
          background: var(--card);
          border: 1px solid var(--hairline);
          border-radius: 20px;
          box-shadow: 0 2px 12px var(--shadow);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .work-card:hover {
          border-color: color-mix(in srgb, var(--teal) 28%, var(--hairline));
          box-shadow: 0 14px 34px var(--shadow);
          transform: translateY(-4px);
        }
        .work-card:last-child:nth-child(3n + 1) {
          grid-column: 2;
        }
        .work-image-wrap {
          padding: 14px 14px 0;
        }
        .work-image {
          aspect-ratio: 16 / 10;
          background: var(--bg-warm);
          border-radius: 13px;
          display: block;
          overflow: hidden;
          position: relative;
        }
        .work-image img {
          display: block;
          height: 100%;
          object-fit: cover;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          width: 100%;
        }
        .work-card:hover .work-image img {
          transform: scale(1.035);
        }
        .work-body {
          display: flex;
          flex: 1;
          flex-direction: column;
          padding: 22px 22px 24px;
        }
        .work-category {
          color: var(--teal);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.08em;
          line-height: 1.35;
          margin-bottom: 11px;
          text-transform: uppercase;
        }
        .work-body h3 {
          color: var(--dark);
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -0.03em;
          line-height: 1.2;
          margin-bottom: 10px;
        }
        .work-body h3 a {
          color: inherit;
          text-decoration: none;
        }
        .work-proof {
          color: var(--muted);
          flex: 1;
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 18px;
        }
        .work-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-bottom: 22px;
        }
        .work-tags span {
          background: var(--bg);
          border: 1px solid var(--hairline);
          border-radius: 7px;
          color: var(--muted);
          font-size: 11px;
          font-weight: 700;
          line-height: 1;
          padding: 6px 9px;
        }
        .work-cta {
          align-items: center;
          color: var(--dark);
          display: inline-flex;
          font-size: 13px;
          font-weight: 800;
          gap: 6px;
          text-decoration: none;
          width: fit-content;
        }
        .work-cta:hover {
          color: var(--teal);
        }
        @media (max-width: 900px) {
          .work-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .work-card:last-child:nth-child(3n + 1) {
            grid-column: 1 / -1;
            justify-self: center;
            width: calc(50% - 12px);
          }
        }
        @media (max-width: 640px) {
          .work-section {
            padding: 84px 20px;
          }
          .work-grid {
            grid-template-columns: 1fr;
          }
          .work-card:last-child:nth-child(3n + 1) {
            grid-column: auto;
            width: 100%;
          }
          .work-heading {
            margin-bottom: 36px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .work-card,
          .work-image img {
            transition: none;
          }
          .work-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
