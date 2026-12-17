import Link from "next/link";
import type { Metadata } from "next";
import { articles } from "./articles";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata: Metadata = {
  title: "Writing",
  description: "News and analysis by Saquib Jamil on trust, safety, AI governance, online harms, platform accountability, and digital rights.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Writing | Saquib Jamil",
    description: "News and analysis by Saquib Jamil on trust, safety, AI governance, online harms, platform accountability, and digital rights.",
    url: "/blog",
    type: "website",
    images: [{ url: articles[0].image, width: 1600, height: 900, alt: articles[0].title }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing | Saquib Jamil",
    description: "News and analysis by Saquib Jamil on trust, safety, AI governance, online harms, platform accountability, and digital rights.",
    images: [articles[0].image],
  },
};

export default function BlogIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="wrap page">
        <h1 className="page-title">Writing</h1>
        <p className="page-sub">
          Articles on trust, safety, AI governance, online harms, platform accountability, and digital rights.
        </p>
        <ul className="post-list" style={{ marginBlockStart: "3rem" }}>
          {articles.map((article) => (
            <li key={article.slug}>
              <time>{article.date}</time>
              <div>
                <h2 style={{ fontSize: "1.5rem", maxInlineSize: "44rem" }}>
                  <Link href={`/blog/${article.slug}`} className="post-title-link">{article.title}</Link>
                </h2>
                <p>{article.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </>
  );
}
