import { ViewTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "../case-studies";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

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
    <>
      <SiteHeader />
      <main id="main-content" className="wrap page">
        <article>
          <Link href="/#work" className="back-link">Back to all work</Link>
          <p className="page-kicker">{cs.category}</p>
          <h1 className="page-title">{cs.title}</h1>
          <p className="page-sub">{cs.role}</p>

          <dl className="facts">
            <div>
              <dt>Audience</dt>
              <dd>{cs.audience}</dd>
            </div>
            <div>
              <dt>Outputs</dt>
              <dd>{cs.outputs}</dd>
            </div>
            <div>
              <dt>Proof</dt>
              <dd>{cs.proof}</dd>
            </div>
          </dl>

          <ViewTransition name={`work-${cs.slug}`}>
            <div className="page-figure">
              <Image src={cs.image} alt={`${cs.title} preview`} fill priority sizes="(max-width: 74rem) 100vw, 68rem" style={{ objectFit: "cover" }} />
            </div>
          </ViewTransition>

          <div className="prose">
            <h2>Operating context</h2>
            <p>{cs.context}</p>

            <h2>Operational challenge</h2>
            <p>{cs.operationalChallenge}</p>

            <h2>Workflow</h2>
            <ol>
              {cs.workflow.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>

            <h2>What I owned</h2>
            <ul>
              {cs.whatIDid.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>Outcome</h2>
            <p>{cs.outcome}</p>

            <h2>Proof and scale</h2>
            <ul>
              {cs.proofPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>Tools and operating artefacts</h2>
            <p>{cs.tools.join(", ")}.</p>

            <h2>Relevant for</h2>
            <p>{cs.relevantFor}</p>

            {cs.link && (
              <p style={{ marginBlockStart: "2rem" }}>
                <a href={cs.link} target="_blank" rel="noopener noreferrer" className="pen-link">
                  Visit {new URL(cs.link).hostname}
                </a>
              </p>
            )}

            <h2>More case studies</h2>
            <ul className="more-list">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/work/${o.slug}`}>{o.title}</Link>
                  <span>{o.proof}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
