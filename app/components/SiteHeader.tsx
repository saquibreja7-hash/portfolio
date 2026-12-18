import Link from "next/link";
import { contact } from "../profile";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
];

/* A minimal header: name, three links and one button. Search and the theme switch live in the footer. */
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="site-name">Saquib Jamil</Link>
        <nav className="site-links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <a href={`mailto:${contact.email}`} className="btn">Say hi</a>
        </nav>
      </div>
    </header>
  );
}
