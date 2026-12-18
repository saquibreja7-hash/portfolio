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
    default: "Saquib Jamil - Trust & Safety Policy, Advocacy and Communications",
    template: "%s | Saquib Jamil",
  },
  description: "Trust and safety professional in New Delhi working on policy, advocacy and communications: coalition briefings and position papers, public campaigns, survivor support, and tools such as Meri Asmita.",
  authors: [{ name: "Saquib Jamil" }],
  openGraph: {
    type: "website",
    siteName: "Saquib Jamil",
    title: "Saquib Jamil - Trust & Safety Policy, Advocacy and Communications",
    description: "Trust and safety professional in New Delhi working on policy, advocacy and communications: coalition briefings and position papers, public campaigns, survivor support, and tools such as Meri Asmita.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saquib Jamil - Trust & Safety Policy, Advocacy and Communications",
    description: "Trust and safety professional in New Delhi working on policy, advocacy and communications: coalition briefings and position papers, public campaigns, survivor support, and tools such as Meri Asmita.",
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
