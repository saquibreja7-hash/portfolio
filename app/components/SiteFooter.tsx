import { Download, Mail, Phone } from "lucide-react";
import ContactQr from "./ContactQr";
import { LinkedInIcon } from "./icons";
import { contact } from "../site-data";

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="wrap">
        <span className="foot-kicker">Currently open to</span>
        <p className="display foot-title">operations &amp; trust and safety roles ✍️</p>
        <p className="foot-text">
          Based in New Delhi. Write to <a href={`mailto:${contact.email}`}>{contact.email}</a> or call{" "}
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>.
        </p>

        <div className="foot-icons">
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href={`mailto:${contact.email}`} aria-label="Email"><Mail /></a>
          <a href={`tel:${contact.phone.replace(/\s/g, "")}`} aria-label="Phone"><Phone /></a>
          <a href={contact.resume} download aria-label="Download resume"><Download /></a>
        </div>

        <div className="foot-card">
          <ContactQr />
        </div>

        <div className="foot-bar">
          <span>© 2026 Saquib Jamil</span>
          <span>JAMSAQ STUDIO</span>
        </div>
      </div>
    </footer>
  );
}
