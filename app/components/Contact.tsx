"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import LinkedInIcon from "./LinkedInIcon";
import { Download, Mail, Phone } from "lucide-react";

const email = "iamsaquib.work@gmail.com";
const phone = "+91 7011925439";

export default function Contact() {
  return (
    <section id="contact">
      {/* Yellow call-to-action band */}
      <div className="cta-band">
        <motion.div
          className="cta-inner"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
        >
          <h2 className="font-display">Got a role or project in mind?</h2>
          <p>
            Operations, programmes, trust and safety, community or product operations: if it needs
            structure and follow-through, let&apos;s talk.
          </p>
          <div className="cta-actions">
            <a href={`mailto:${email}`} className="btn-ghost cta-primary">Get in touch 👋</a>
            <a href="/Saquib_Jamil_Operations_Resume.pdf" download className="btn-ghost">
              Download resume
            </a>
          </div>
        </motion.div>
      </div>

      {/* Charcoal footer */}
      <footer className="foot">
        <div className="foot-inner">
          <span className="foot-kicker">Currently open to</span>
          <p className="font-display foot-title">operations &amp; trust and safety roles ✍️</p>
          <p className="foot-text">
            Based in New Delhi. Reach me at <a href={`mailto:${email}`}>{email}</a> or{" "}
            <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>.
          </p>

          <div className="foot-icons">
            <a href="https://linkedin.com/in/saquibjamil" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={18} />
            </a>
            <a href={`mailto:${email}`} aria-label="Email">
              <Mail size={18} />
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`} aria-label="Phone">
              <Phone size={18} />
            </a>
            <a href="/Saquib_Jamil_Operations_Resume.pdf" download aria-label="Download resume">
              <Download size={18} />
            </a>
          </div>

          <Link href="/work/meri-asmita" className="foot-feature">
            <span aria-hidden="true">🛡️</span>
            Explore Meri Asmita, my open-source NCII reporting platform
          </Link>

          <div className="foot-bar">
            <span>© 2026 Saquib Jamil</span>
            <span>JAMSAQ STUDIO</span>
          </div>
        </div>
      </footer>

      <style>{`
        .cta-band { background: var(--sun); color: var(--on-color); padding: 88px 20px; }
        .cta-inner { max-width: 640px; margin: 0 auto; text-align: center; }
        .cta-inner h2 { font-size: clamp(30px, 4.4vw, 42px); font-weight: 700; line-height: 1.12; margin-bottom: 16px; }
        .cta-inner p { font-size: 17px; line-height: 1.6; opacity: 0.88; }
        .cta-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 30px; }
        .cta-primary { background: var(--on-color); color: #fff; border-color: var(--on-color); }
        .cta-primary:hover { background: #000; }

        .foot { background: var(--ink); color: rgba(255,255,255,0.85); padding: 72px 20px 0; }
        .foot-inner { max-width: 1152px; margin: 0 auto; text-align: center; }
        .foot-kicker { font-size: 15px; color: rgba(255,255,255,0.7); }
        .foot-title { font-size: clamp(24px, 3.4vw, 32px); font-weight: 700; color: #fff; margin: 8px 0 14px; }
        .foot-text { font-size: 15px; line-height: 1.6; color: rgba(255,255,255,0.78); }
        .foot-text a { color: #fff; text-decoration: underline; text-decoration-color: var(--sun); text-underline-offset: 3px; }
        .foot-icons { display: flex; justify-content: center; gap: 14px; margin: 32px 0; }
        .foot-icons a {
          width: 52px; height: 52px; border-radius: 14px; background: rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center; color: #fff;
          transition: background 0.2s, color 0.2s, transform 0.2s;
        }
        .foot-icons a:hover { background: var(--sun); color: var(--on-color); transform: translateY(-3px); }
        .foot-feature {
          display: flex; flex-direction: column; align-items: center; gap: 10px;
          max-width: 460px; margin: 0 auto; padding: 22px 24px; border-radius: 16px;
          background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.85);
          text-decoration: none; font-size: 15px; transition: background 0.2s;
        }
        .foot-feature span { font-size: 26px; }
        .foot-feature:hover { background: rgba(255,255,255,0.1); }
        .foot-bar {
          display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px;
          margin-top: 48px; padding: 24px 0 32px; border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 13px; color: rgba(255,255,255,0.7);
        }
        @media (max-width: 520px) { .foot-bar { justify-content: center; } }
      `}</style>
    </section>
  );
}
