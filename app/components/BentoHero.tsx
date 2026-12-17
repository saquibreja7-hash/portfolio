"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import LinkedInIcon from "./LinkedInIcon";
import { useState } from "react";
import { ArrowUpRight, Briefcase, Download, Mail, Phone, Search } from "lucide-react";

const email = "iamsaquib.work@gmail.com";
const phone = "+91 7011925439";

const orgs = ["CSR", "Samsung", "TASI", "ACTS"];

/* LinkedIn followers for the Centre for Social Research page: when I started, and now. */
const growth = [7000, 17500];

function Tile({
  area,
  className = "",
  delay = 0,
  children,
}: {
  area: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`tile bento-${area} ${className}`}
      style={{ gridArea: area }}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

function HeartTile() {
  const [taps, setTaps] = useState(0);
  const reduce = useReducedMotion();

  return (
    <Tile area="love" delay={0.2} className="bento-love">
      <button
        type="button"
        className="bento-love-btn"
        onClick={() => setTaps((t) => t + 1)}
        aria-label={`Send some love. Sent ${taps} so far`}
      >
        <motion.span
          key={taps}
          aria-hidden="true"
          className="bento-heart"
          initial={reduce ? false : { scale: 0.6, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 12 }}
        >
          ❤️
        </motion.span>
        <span className="bento-love-count">{taps === 0 ? "tap me" : `${taps} ♥ sent`}</span>
      </button>
      <Link href="/work/lets-love" className="bento-love-link">
        Let&apos;s Love, live on Google Play <ArrowUpRight size={12} />
      </Link>
    </Tile>
  );
}

export default function BentoHero() {
  const max = Math.max(...growth);

  return (
    <section id="top" className="bento-section" aria-label="Introduction">
      <div className="bento-grid">
        {/* Intro */}
        <Tile area="intro" className="bento-intro">
          <span className="bento-hello">👋 Hello, I&apos;m</span>
          <h1 className="font-display bento-name">Saquib Jamil</h1>
          <p className="bento-tagline">
            I run trust &amp; safety programmes and build the systems behind them.
          </p>
          <div className="bento-chips">
            <span>Operations</span>
            <span>Trust &amp; Safety</span>
            <span>Product Builder</span>
          </div>
        </Tile>

        {/* Photo */}
        <Tile area="photo" delay={0.08} className="bento-photo">
          <Image
            src="/photo.jpg"
            alt="Saquib Jamil"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 280px"
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
          />
          <span className="bento-sparkle s1" aria-hidden="true">✨</span>
          <span className="bento-sparkle s2" aria-hidden="true">⭐</span>
          <div className="bento-photo-tag">📍 New Delhi, India</div>
        </Tile>

        {/* Featured product */}
        <Tile area="feat" delay={0.12} className="bento-feat">
          <Link href="/work/meri-asmita" className="bento-fill-link">
            <div className="bento-feat-grid" aria-hidden="true" />
            <span className="bento-sparkle s3" aria-hidden="true">✨</span>
            <div className="bento-feat-body">
              <span className="bento-feat-emoji" aria-hidden="true">🛡️</span>
              <div>
                <h2 className="font-display">Meri Asmita</h2>
                <p>Trauma-informed NCII reporting. Selected for Cloudflare for Startups.</p>
              </div>
            </div>
            <span className="bento-more">
              Check it out <ArrowUpRight size={14} />
            </span>
          </Link>
        </Tile>

        {/* Search */}
        <Tile area="search" delay={0.16} className="bento-search">
          <button
            type="button"
            className="bento-fill-btn"
            onClick={() => window.dispatchEvent(new Event("open-command-menu"))}
          >
            <Search size={34} strokeWidth={2.2} aria-hidden="true" />
            <span className="bento-search-label">Search my work</span>
            <kbd>Ctrl / ⌘ K</kbd>
          </button>
        </Tile>

        {/* Fun: heart */}
        <HeartTile />

        {/* Now */}
        <Tile area="now" delay={0.24} className="bento-now">
          <div className="bento-now-head">
            <Briefcase size={14} aria-hidden="true" />
            <span>Currently</span>
          </div>
          <p className="font-display bento-now-role">Project Coordinator, Trust &amp; Safety</p>
          <p className="bento-now-org">Centre for Social Research</p>
        </Tile>

        {/* Outreach stats */}
        <Tile area="stats" delay={0.28} className="bento-stats">
          <div className="bento-dots" aria-hidden="true" />
          <Link href="/work/grosafe-india" className="bento-fill-link bento-stats-inner">
            <div>
              <span className="bento-stats-title">GroSafe India</span>
              <span className="bento-stats-sub">Digital-safety outreach</span>
            </div>
            <div className="bento-stats-row">
              <div>
                <strong>100+</strong>
                <span>sessions</span>
              </div>
              <span className="bento-divider" aria-hidden="true" />
              <div>
                <strong>2,000+</strong>
                <span>students</span>
              </div>
            </div>
          </Link>
        </Tile>

        {/* Growth */}
        <Tile area="growth" delay={0.32} className="bento-growth">
          <Link href="/work/csr-communications" className="bento-fill-link bento-growth-inner">
            <div>
              <span className="bento-growth-title">📈 CSR on LinkedIn</span>
              <span className="bento-growth-sub">Followers while I ran comms</span>
            </div>
            <div className="bento-growth-bars" aria-hidden="true">
              {growth.map((v, i) => (
                <motion.span
                  key={v}
                  initial={{ height: 0 }}
                  animate={{ height: `${(v / max) * 100}%` }}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.08 }}
                />
              ))}
            </div>
            <p className="bento-growth-figure">
              7,000 <span aria-hidden="true">→</span><span className="sr-only">to</span> <strong>17,500</strong>
            </p>
          </Link>
        </Tile>

        {/* Worked with */}
        <Tile area="orgs" delay={0.36} className="bento-orgs">
          <a href="#organisations" className="bento-fill-link">
            <div className="bento-orgs-head">
              <span>Worked with</span>
              <span className="bento-orgs-more">+2 more</span>
            </div>
            <div className="bento-orgs-grid">
              {orgs.map((o) => (
                <span key={o}>{o}</span>
              ))}
            </div>
          </a>
        </Tile>

        {/* Connect */}
        <Tile area="connect" delay={0.4} className="bento-connect">
          <span className="bento-connect-title">Let&apos;s connect</span>
          <div className="bento-connect-grid">
            <a href="https://linkedin.com/in/saquibjamil" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon size={18} />
            </a>
            <a href={`mailto:${email}`} aria-label={`Email ${email}`}>
              <Mail size={18} />
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`} aria-label={`Call ${phone}`}>
              <Phone size={18} />
            </a>
            <a href="/Saquib_Jamil_Operations_Resume.pdf" download aria-label="Download resume">
              <Download size={18} />
            </a>
          </div>
        </Tile>
      </div>

      <style>{`
        .bento-section {
          max-width: 1152px;
          margin: 0 auto;
          padding: 96px 20px 56px;
        }
        .bento-grid {
          display: grid;
          gap: 16px;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          grid-template-rows: 280px 160px 160px;
          grid-template-areas:
            "intro  intro photo feat"
            "search love  photo now"
            "stats  growth orgs connect";
        }
        .sr-only {
          position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
          overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
        }
        .bento-fill-link, .bento-fill-btn {
          display: flex; flex-direction: column; width: 100%; height: 100%;
          color: inherit; text-decoration: none; background: none; border: 0; font: inherit; cursor: pointer;
        }

        /* Intro */
        .bento-intro {
          background: linear-gradient(135deg, var(--sun) 0%, var(--sun-soft) 100%);
          color: var(--on-color);
          padding: 32px;
          display: flex; flex-direction: column; justify-content: center;
        }
        .bento-hello { font-size: 16px; font-weight: 500; margin-bottom: 10px; }
        .bento-name {
          font-size: clamp(40px, 5.4vw, 64px);
          font-weight: 700; line-height: 1.02; letter-spacing: -0.02em; margin-bottom: 14px;
        }
        .bento-tagline { font-size: clamp(16px, 1.6vw, 19px); line-height: 1.5; max-width: 470px; opacity: 0.9; }
        .bento-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
        .bento-chips span {
          padding: 6px 16px; border-radius: 999px; font-size: 13px; font-weight: 600;
          background: rgba(255,255,255,0.38); backdrop-filter: blur(4px);
        }

        /* Photo */
        .bento-photo { background: linear-gradient(160deg, var(--sun-soft), var(--sage)); }
        .bento-photo img { transition: transform 0.6s ease; }
        .bento-photo:hover img { transform: scale(1.03); }
        .bento-photo::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.45), transparent 40%);
          pointer-events: none;
        }
        .bento-photo-tag {
          position: absolute; left: 14px; bottom: 14px; z-index: 2;
          padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 600;
          background: rgba(255,255,255,0.9); color: var(--on-color);
        }
        .bento-sparkle { position: absolute; z-index: 2; pointer-events: none; animation: twinkle 2.6s ease-in-out infinite; }
        .bento-sparkle.s1 { top: 7%; left: 10%; font-size: 24px; }
        .bento-sparkle.s2 { top: 22%; right: 12%; font-size: 15px; animation-delay: 0.8s; }
        .bento-sparkle.s3 { top: 14px; right: 16px; font-size: 22px; }
        @keyframes twinkle {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 0.85; }
          50% { transform: scale(1.25) rotate(10deg); opacity: 1; }
        }

        /* Featured */
        .bento-feat { background: linear-gradient(160deg, var(--bg-warm), var(--card)); border: 1px solid var(--hairline); }
        .bento-feat .bento-fill-link { padding: 24px; justify-content: space-between; position: relative; }
        .bento-feat-grid {
          position: absolute; inset: 0; opacity: 0.5; pointer-events: none;
          background-image:
            linear-gradient(var(--hairline) 1px, transparent 1px),
            linear-gradient(90deg, var(--hairline) 1px, transparent 1px);
          background-size: 33px 33px;
          mask-image: linear-gradient(to bottom, black 55%, transparent 90%);
        }
        .bento-feat-body { position: relative; display: flex; gap: 12px; align-items: flex-start; margin-top: auto; margin-bottom: auto; }
        .bento-feat-emoji { font-size: 36px; line-height: 1; }
        .bento-feat h2 { font-size: 24px; font-weight: 700; color: var(--dark); margin-bottom: 4px; }
        .bento-feat p { font-size: 14px; line-height: 1.45; color: var(--muted); }
        .bento-more { position: relative; display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 500; color: var(--muted); }
        .bento-feat:hover .bento-more { color: var(--dark); }

        /* Search */
        .bento-search { background: var(--sage); color: #fff; }
        .bento-search .bento-fill-btn { align-items: center; justify-content: center; gap: 8px; color: #fff; }
        .bento-search svg { transition: transform 0.3s ease; }
        .bento-search:hover svg { transform: rotate(-12deg) scale(1.1); }
        .bento-search-label { font-size: 14px; font-weight: 600; }
        .bento-search kbd {
          font-family: inherit; font-size: 11px; padding: 2px 8px; border-radius: 6px;
          background: rgba(255,255,255,0.16); color: rgba(255,255,255,0.85);
        }

        /* Love */
        .bento-love { background: var(--sun-soft); color: var(--on-color); display: flex; flex-direction: column; }
        .bento-love-btn {
          flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px;
          background: none; border: 0; cursor: pointer; color: inherit; font: inherit;
        }
        .bento-heart { font-size: 46px; line-height: 1; display: inline-block; }
        .bento-love-count { font-size: 11px; opacity: 0.6; }
        .bento-love-link {
          display: inline-flex; align-items: center; justify-content: center; gap: 4px;
          font-size: 12px; font-weight: 600; color: var(--on-color); text-decoration: none;
          padding: 0 10px 12px; opacity: 0.8;
        }
        .bento-love-link:hover { opacity: 1; text-decoration: underline; }

        /* Now */
        .bento-now { background: linear-gradient(135deg, var(--amber-light), var(--bg-warm)); padding: 20px; display: flex; flex-direction: column; justify-content: center; }
        .bento-now-head { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--amber); font-weight: 600; margin-bottom: 10px; }
        .bento-now-role { font-size: 17px; font-weight: 700; line-height: 1.2; color: var(--dark); }
        .bento-now-org { font-size: 13px; color: var(--muted); margin-top: 6px; }

        /* Stats */
        .bento-stats { background: linear-gradient(135deg, var(--sage), var(--sage-deep)); color: #fff; }
        .bento-dots {
          position: absolute; inset: 0; opacity: 0.14; pointer-events: none;
          background-image: radial-gradient(circle at 2px 2px, #fff 1px, transparent 0);
          background-size: 20px 20px;
        }
        .bento-stats-inner { position: relative; padding: 20px; justify-content: space-between; }
        .bento-stats-title { display: block; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.9); }
        .bento-stats-sub { display: block; font-size: 12px; color: rgba(255,255,255,0.7); margin-top: 2px; }
        .bento-stats-row { display: flex; align-items: flex-end; gap: 18px; }
        .bento-stats-row strong { display: block; font-size: 32px; line-height: 1; font-weight: 800; }
        .bento-stats-row span { font-size: 12px; color: rgba(255,255,255,0.75); }
        .bento-divider { width: 1px; height: 36px; background: rgba(255,255,255,0.25); }

        /* Growth */
        .bento-growth { background: linear-gradient(140deg, #23304a, #2b2a35 55%, #2e2a26); color: #fff; }
        .bento-growth-inner { padding: 20px; justify-content: space-between; }
        .bento-growth-title { display: block; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.9); }
        .bento-growth-sub { display: block; font-size: 12px; color: rgba(255,255,255,0.65); margin-top: 2px; }
        .bento-growth-bars {
          position: absolute; right: 20px; top: 18px; height: 52px; width: 40px;
          display: flex; align-items: flex-end; gap: 6px;
        }
        .bento-growth-bars span { flex: 1; border-radius: 3px 3px 0 0; background: linear-gradient(to top, var(--sun), #ffe78a); }
        .bento-growth-figure { font-size: 14px; color: rgba(255,255,255,0.75); }
        .bento-growth-figure strong { font-size: 30px; color: #fff; font-weight: 800; }

        /* Orgs */
        .bento-orgs { background: var(--card); border: 1px solid var(--hairline); }
        .bento-orgs .bento-fill-link { padding: 16px; justify-content: center; }
        .bento-orgs-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 10px; font-size: 14px; font-weight: 600; color: var(--dark); }
        .bento-orgs-more { font-size: 12px; font-weight: 400; color: var(--light-text); }
        .bento-orgs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .bento-orgs-grid span {
          height: 38px; border-radius: 10px; background: var(--bg-warm);
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 800; letter-spacing: 0.04em; color: var(--dark);
        }

        /* Connect */
        .bento-connect { background: var(--sun); color: var(--on-color); padding: 16px; display: flex; flex-direction: column; justify-content: center; }
        .bento-connect-title { font-size: 14px; font-weight: 600; margin-bottom: 10px; }
        .bento-connect-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .bento-connect-grid a {
          height: 44px; border-radius: 12px; background: rgba(255,255,255,0.5);
          display: flex; align-items: center; justify-content: center; color: var(--on-color);
          transition: background 0.2s, transform 0.2s;
        }
        .bento-connect-grid a:hover { background: rgba(255,255,255,0.8); transform: translateY(-2px); }

        @media (max-width: 1024px) {
          .bento-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            grid-template-rows: 240px 170px 160px 160px;
            grid-template-areas:
              "intro  intro  photo"
              "feat   search photo"
              "love   now    stats"
              "growth orgs   connect";
          }
        }
        @media (max-width: 680px) {
          .bento-section { padding-top: 84px; }
          .bento-grid {
            gap: 12px;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: auto 320px 150px 190px 140px 150px 150px 150px;
            grid-template-areas:
              "intro  intro"
              "photo  photo"
              "search love"
              "feat   feat"
              "now    now"
              "stats  stats"
              "growth growth"
              "orgs   connect";
          }
          .bento-intro { padding: 26px 22px; }
          .bento-orgs-grid span { height: 30px; font-size: 11px; }
          .bento-connect-grid a { height: 38px; }
        }
      `}</style>
    </section>
  );
}
