"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { contact } from "../site-data";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/blog" },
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
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="site-name" aria-label="Saquib Jamil, home">
          <span className="site-mark" aria-hidden="true">S</span>
          Saquib
        </Link>

        <nav className="site-links" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>

        <div className="site-tools">
          <button type="button" className="icon-btn" aria-label="Search the site" title="Search (Ctrl or Cmd + K)"
            onClick={() => window.dispatchEvent(new Event("open-command-menu"))}>
            <Search />
          </button>
          <button type="button" className="icon-btn theme-toggle" onClick={toggleScheme}>
            <span className="to-dark"><Moon /><span className="sr-only">Switch to dark theme</span></span>
            <span className="to-light"><Sun /><span className="sr-only">Switch to light theme</span></span>
          </button>
          <a href={`mailto:${contact.email}`} className="btn" style={{ padding: "0.45rem 1.1rem" }}>Say Hi 👋</a>
          <button type="button" className="icon-btn menu-btn" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="site-menu" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a href={`mailto:${contact.email}`} className="btn">Say Hi 👋</a>
        </nav>
      )}
    </header>
  );
}
