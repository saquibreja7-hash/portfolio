import Link from "next/link";
import { contact } from "../site-data";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <span>© 2026 Saquib Jamil, JAMSAQ STUDIO</span>
        <nav aria-label="Footer">
          <Link href="/#work">Work</Link>
          <Link href="/blog">Writing</Link>
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
