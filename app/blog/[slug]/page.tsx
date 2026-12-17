import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articles, getArticle } from "../articles";
import { siteUrl } from "../../site-data";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author }],
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title: `${article.title} | Saquib Jamil`,
      description: article.excerpt,
      type: "article",
      url: `/blog/${article.slug}`,
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, width: 1600, height: 900, alt: article.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${article.title} | Saquib Jamil`,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) notFound();
  const [leadSection, ...bodySections] = article.sections;
  const leadParagraph = leadSection?.paragraphs[0] || article.excerpt;
  const remainingLeadParagraphs = leadSection ? leadSection.paragraphs.slice(1) : [];
  const sections = [
    ...(remainingLeadParagraphs.length > 0 ? [{ paragraphs: remainingLeadParagraphs }] : []),
    ...bodySections,
  ];
  const shareUrl = `${siteUrl}/blog/${article.slug}`;

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap page">
        <article>
          <Link href="/blog" className="back-link">Back to all writing</Link>
          <h1 className="page-title" style={{ maxInlineSize: "26ch" }}>{article.title}</h1>
          <p className="page-kicker">
            {article.author}, <time>{article.date}</time>
          </p>

          <div className="page-figure" style={{ aspectRatio: "16 / 9", maxInlineSize: "56rem" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={article.image} alt="" style={{ inlineSize: "100%", blockSize: "100%", objectFit: "cover" }} />
          </div>

          <div className="prose">
            <p className="lead">{leadParagraph}</p>
            {sections.map((section, index) => (
              <section key={index}>
                {section.heading && <h2>{section.heading}</h2>}
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            <p className="share-row">
              <span>Share this article:</span>
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">X</a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
