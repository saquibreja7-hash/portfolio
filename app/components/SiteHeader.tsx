"use client";
import Link from "next/link";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Record", href: "/#record" },
  { label: "Writing", href: "/blog" },
  { label: "Contact", href: "/#contact" },
];

const KEY = "color-scheme";

/*
  Two-state scheme toggle. With nothing stored the site follows the system.
  Toggling stores an override only while it differs from the system setting,
  so toggling back hands control to the system again.
*/
function toggleScheme() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let stored: string | null = null;
  try { stored = localStorage.getItem(KEY); } catch {}
  const shown = stored === "dark" || stored === "light" ? stored : system;
  const target = shown === "dark" ? "light" : "dark";
  try {
    if (target === system) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, target);
  } catch {}
  if (meta) meta.content = target === system ? "light dark" : target;
}

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="site-name">Saquib Jamil</Link>
        <nav className="site-links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <button type="button" className="text-btn" onClick={() => window.dispatchEvent(new Event("open-command-menu"))}>
            Search
          </button>
          <button type="button" className="text-btn theme-toggle" onClick={toggleScheme}>
            <span className="to-dark">Dark<span className="sr-only"> theme</span></span>
            <span className="to-light">Light<span className="sr-only"> theme</span></span>
          </button>
          <a href="mailto:iamsaquib.work@gmail.com" className="site-cta">Say hi</a>
        </nav>
      </div>
    </header>
  );
}
