"use client";
import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { Menu, X, Moon, Sun, Search } from "lucide-react";

const email = "iamsaquib.work@gmail.com";

const links = [
  { label: "Home", href: "/#top" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Writing", href: "/blog" },
];

function subscribeTheme(callback: () => void) {
  window.addEventListener("theme-change", callback);
  return () => window.removeEventListener("theme-change", callback);
}

function getThemeSnapshot() {
  const stored = localStorage.getItem("theme");
  return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  function toggleDark() {
    localStorage.setItem("theme", dark ? "light" : "dark");
    window.dispatchEvent(new Event("theme-change"));
  }

  function openSearch() {
    setOpen(false);
    window.dispatchEvent(new Event("open-command-menu"));
  }

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link href="/#top" className="site-nav-logo" aria-label="Saquib Jamil, home">
          <span className="site-nav-mark" aria-hidden="true">S</span>
          <span className="font-display">Saquib</span>
        </Link>

        <nav className="site-nav-links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>

        <div className="site-nav-actions">
          <button type="button" className="site-nav-icon" onClick={openSearch} aria-label="Search the site" title="Search (Ctrl/Cmd + K)">
            <Search size={16} />
          </button>
          <button type="button" className="site-nav-icon" onClick={toggleDark}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}>
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href={`mailto:${email}`} className="btn-sun site-nav-cta">Say Hi 👋</a>
          <button type="button" className="site-nav-burger" onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="site-nav-mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a href="/Saquib_Jamil_Operations_Resume.pdf" download onClick={() => setOpen(false)}>Download resume</a>
          <a href={`mailto:${email}`} className="btn-sun" style={{ justifyContent: "center", marginTop: 14 }}>
            Say Hi 👋
          </a>
        </div>
      )}

      <style>{`
        .site-nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          background: color-mix(in srgb, var(--bg) 82%, transparent);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--hairline);
        }
        .site-nav-inner {
          max-width: 1152px; margin: 0 auto; padding: 0 20px;
          height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 16px;
        }
        .site-nav-logo {
          display: inline-flex; align-items: center; gap: 10px;
          text-decoration: none; color: var(--dark); font-size: 20px; font-weight: 700;
        }
        .site-nav-mark {
          width: 32px; height: 32px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
          background: var(--sun); color: var(--on-color);
          font-family: var(--font-display), Georgia, serif; font-weight: 800; font-size: 17px;
          transform: rotate(-8deg);
        }
        .site-nav-links { display: flex; align-items: center; gap: 30px; }
        .site-nav-links a {
          position: relative; font-size: 15px; font-weight: 500;
          color: var(--muted); text-decoration: none; transition: color 0.2s;
        }
        .site-nav-links a::after {
          content: ""; position: absolute; left: 0; bottom: -4px; height: 2px; width: 0;
          background: var(--sun); transition: width 0.3s ease;
        }
        .site-nav-links a:hover { color: var(--dark); }
        .site-nav-links a:hover::after { width: 100%; }
        .site-nav-actions { display: flex; align-items: center; gap: 8px; }
        .site-nav-icon {
          width: 36px; height: 36px; border-radius: 50%;
          border: 1px solid var(--hairline); background: var(--card); color: var(--muted);
          display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
          transition: color 0.2s, border-color 0.2s;
        }
        .site-nav-icon:hover { color: var(--dark); border-color: var(--sun); }
        .site-nav-cta { padding: 8px 18px; margin-left: 4px; }
        .site-nav-burger {
          display: none; background: none; border: none; color: var(--dark);
          padding: 8px; margin-right: -8px; cursor: pointer;
        }
        .site-nav-mobile {
          display: flex; flex-direction: column;
          background: var(--card); border-top: 1px solid var(--hairline); padding: 8px 20px 20px;
        }
        .site-nav-mobile > a:not(.btn-sun) {
          padding: 14px 0; font-size: 16px; font-weight: 500; color: var(--dark);
          text-decoration: none; border-bottom: 1px solid var(--hairline);
        }
        @media (max-width: 820px) {
          .site-nav-links, .site-nav-cta { display: none; }
          .site-nav-burger { display: inline-flex; }
        }
      `}</style>
    </header>
  );
}
