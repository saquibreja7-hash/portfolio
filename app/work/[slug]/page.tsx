import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "../case-studies";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (!cs) return {};

  return {
    title: `${cs.title} | Case Study`,
    description: cs.context,
    alternates: { canonical: `/work/${cs.slug}` },
    openGraph: {
      title: `${cs.title} | Saquib Jamil`,
      description: cs.context,
      type: "article",
      url: `/work/${cs.slug}`,
      images: [{ url: cs.image, width: 1200, height: 800, alt: cs.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${cs.title} | Saquib Jamil`,
      description: cs.context,
      images: [cs.image],
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);

  if (!cs) notFound();

  const others = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <main style={{ minHeight: "100vh", background: "var(--surface)" }}>
      <nav className="cs-nav" aria-label="Portfolio navigation">
        <Link href="/" className="cs-logo">Saquib.</Link>
        <div className="cs-nav-links">
          <Link href="/#about">About</Link>
          <Link href="/#work">Work</Link>
          <Link href="/#gallery">Gallery</Link>
          <Link href="/blog">Writing</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </nav>

      <article className="cs-body">
        <Link href="/#work" className="cs-back">← Back to work</Link>
        <span className="cs-pill">{cs.category}</span>
        <h1>{cs.title}</h1>
        <p className="cs-role">{cs.role}</p>

        <div className="cs-facts">
          <div>
            <span>Audience</span>
            <p>{cs.audience}</p>
          </div>
          <div>
            <span>Outputs</span>
            <p>{cs.outputs}</p>
          </div>
          <div>
            <span>Proof</span>
            <p>{cs.proof}</p>
          </div>
        </div>

        <div className="cs-image">
          <Image src={cs.image} alt={`${cs.title} preview`} fill sizes="(max-width: 900px) 100vw, 860px" style={{ objectFit: "cover" }} />
        </div>

        <section>
          <h2>Operating context</h2>
          <p>{cs.context}</p>
        </section>

        <section>
          <h2>Operational challenge</h2>
          <p>{cs.operationalChallenge}</p>
        </section>

        <section>
          <h2>Workflow</h2>
          <ol className="cs-workflow">
            {cs.workflow.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>What I owned</h2>
          <ul>
            {cs.whatIDid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Outcome</h2>
          <p>{cs.outcome}</p>
        </section>

        <section>
          <h2>Proof and scale</h2>
          <ul>
            {cs.proofPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Tools and operating artefacts</h2>
          <div className="cs-tools">
            {cs.tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        </section>

        <section>
          <h2>Relevant for</h2>
          <p>{cs.relevantFor}</p>
        </section>

        {cs.link && (
          <a href={cs.link} target="_blank" rel="noopener noreferrer" className="cs-external">
            Visit project ↗
          </a>
        )}

        <div className="cs-more">
          <h2>More case studies</h2>
          <div className="cs-more-grid">
            {others.map((o) => (
              <Link key={o.slug} href={`/work/${o.slug}`} className="cs-more-card">
                <span>{o.category}</span>
                <strong>{o.title}</strong>
                <p>{o.proof}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>

      <style>{`
        .cs-nav {
          max-width: 1100px;
          margin: 0 auto;
          padding: 18px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }
        .cs-logo {
          color: var(--dark);
          font-size: 20px;
          font-weight: 800;
          text-decoration: none;
          letter-spacing: -0.03em;
        }
        .cs-nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
        }
        .cs-nav-links a {
          color: var(--muted);
          text-decoration: none;
          font-size: 13px;
          font-weight: 800;
        }
        .cs-body {
          max-width: 860px;
          margin: 0 auto;
          padding: 40px 40px 96px;
        }
        .cs-back {
          display: inline-block;
          color: var(--muted);
          text-decoration: none;
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 0.04em;
          margin-bottom: 22px;
        }
        .cs-pill {
          display: block;
          width: fit-content;
          border-radius: 999px;
          background: var(--teal);
          color: white;
          padding: 5px 12px;
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-bottom: 18px;
        }
        .cs-body h1 {
          font-size: clamp(34px, 5vw, 52px);
          line-height: 1.05;
          letter-spacing: -0.045em;
          font-weight: 900;
          color: var(--dark);
          margin: 0 0 10px;
        }
        .cs-role {
          font-size: 15px;
          font-weight: 700;
          color: var(--teal);
          margin: 0 0 32px;
        }
        .cs-facts {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 32px;
        }
        .cs-facts > div {
          border: 1px solid var(--hairline);
          border-radius: 14px;
          background: var(--card);
          padding: 16px 18px;
        }
        .cs-facts span {
          display: block;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--teal);
          margin-bottom: 8px;
        }
        .cs-facts p {
          font-size: 13px;
          line-height: 1.6;
          color: var(--muted);
          margin: 0;
        }
        .cs-image {
          position: relative;
          aspect-ratio: 16 / 9;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid var(--hairline);
          margin-bottom: 44px;
          background: var(--bg-warm);
        }
        .cs-body section h2 {
          font-size: 20px;
          line-height: 1.3;
          font-weight: 900;
          letter-spacing: -0.025em;
          color: var(--dark);
          margin: 34px 0 12px;
        }
        .cs-body section p {
          font-size: 17px;
          line-height: 1.8;
          color: var(--muted);
          margin: 0 0 20px;
        }
        .cs-body section ul {
          margin: 0 0 20px;
          padding-left: 22px;
        }
        .cs-body section li {
          font-size: 17px;
          line-height: 1.8;
          color: var(--muted);
          margin-bottom: 8px;
        }
        .cs-workflow {
          list-style: none;
          padding: 0 !important;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .cs-workflow li {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 !important;
          border: 1px solid var(--hairline);
          border-radius: 12px;
          background: var(--card);
          padding: 13px 15px;
          font-size: 14px !important;
          line-height: 1.45 !important;
        }
        .cs-workflow li span {
          color: var(--teal);
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 0.08em;
        }
        .cs-tools {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .cs-tools span {
          border: 1px solid var(--hairline);
          border-radius: 999px;
          background: var(--card);
          color: var(--muted);
          padding: 7px 12px;
          font-size: 12px;
          font-weight: 700;
        }
        .cs-external {
          display: inline-block;
          margin-top: 12px;
          background: var(--teal);
          color: white;
          font-size: 13px;
          font-weight: 700;
          padding: 12px 26px;
          border-radius: 999px;
          text-decoration: none;
        }
        .cs-more {
          margin-top: 64px;
          padding-top: 32px;
          border-top: 1px solid var(--hairline);
        }
        .cs-more h2 {
          font-size: 18px;
          font-weight: 900;
          letter-spacing: -0.02em;
          color: var(--dark);
          margin-bottom: 18px;
        }
        .cs-more-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        .cs-more-card {
          border: 1px solid var(--hairline);
          border-radius: 14px;
          background: var(--card);
          padding: 18px;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .cs-more-card span {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--teal);
        }
        .cs-more-card strong {
          font-size: 15px;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: var(--dark);
          line-height: 1.25;
        }
        .cs-more-card p {
          font-size: 12px;
          color: var(--muted);
          margin: 0;
          line-height: 1.5;
        }
        @media (max-width: 760px) {
          .cs-nav-links { display: none; }
          .cs-body { padding-left: 24px; padding-right: 24px; }
          .cs-facts, .cs-more-grid, .cs-workflow { grid-template-columns: 1fr; }
        }
      `}</style>
    </main>
  );
}
