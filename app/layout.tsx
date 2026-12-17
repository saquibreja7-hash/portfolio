import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { MotionConfig } from "framer-motion";
import CommandMenu from "./components/CommandMenu";
import { commandItems, siteUrl } from "./site-data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Saquib Jamil - Operations & Trust and Safety",
    template: "%s | Saquib Jamil",
  },
  description: "Operations and Trust & Safety professional coordinating multi-stakeholder programmes, community operations, digital-safety initiatives, and live technology products.",
  authors: [{ name: "Saquib Jamil" }],
  openGraph: {
    type: "website",
    siteName: "Saquib Jamil",
    title: "Saquib Jamil - Operations & Trust and Safety",
    description: "Operations and Trust & Safety professional coordinating multi-stakeholder programmes, community operations, digital-safety initiatives, and live technology products.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saquib Jamil - Operations & Trust and Safety",
    description: "Operations and Trust & Safety professional coordinating multi-stakeholder programmes, community operations, digital-safety initiatives, and live technology products.",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Saquib Jamil",
  jobTitle: "Project Coordinator, Trust & Safety",
  url: siteUrl,
  image: `${siteUrl}/photo.jpg`,
  worksFor: { "@type": "Organization", name: "Centre for Social Research" },
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  sameAs: ["https://linkedin.com/in/saquibjamil"],
  knowsAbout: [
    "Communications",
    "Digital Safety",
    "Trust and Safety",
    "Online Safety",
    "Gender Justice",
    "Product Building",
    "Operations",
    "Programme Operations",
    "Community Operations",
    "Stakeholder Operations",
    "Product Operations",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} antialiased`}>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <MotionConfig reducedMotion="user">
          {children}
          <CommandMenu items={commandItems} />
        </MotionConfig>
      </body>
    </html>
  );
}
