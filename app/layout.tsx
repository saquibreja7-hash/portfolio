import type { Metadata } from "next";
import { Anek_Latin, Besley } from "next/font/google";
import "./globals.css";
import CommandMenu from "./components/CommandMenu";
import { commandItems, siteUrl } from "./site-data";

/* Besley: a Clarendon-style slab for headings. Anek Latin (Ek Type, India) for text. */
const display = Besley({ subsets: ["latin"], variable: "--font-display" });
const text = Anek_Latin({ subsets: ["latin"], variable: "--font-text" });

/* Applies a stored light/dark override before first paint. See SiteHeader. */
const schemeScript = `try{var s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark")document.querySelector('meta[name="color-scheme"]').content=s}catch(e){}`;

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
    <html lang="en" className={`${display.variable} ${text.variable} antialiased`}>
      <head>
        <meta name="color-scheme" content="light dark" suppressHydrationWarning />
        <script dangerouslySetInnerHTML={{ __html: schemeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
        <CommandMenu items={commandItems} />
      </body>
    </html>
  );
}
