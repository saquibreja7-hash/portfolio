"use client";

const KEY = "color-scheme";

/*
  Two-state scheme toggle. With nothing stored the site follows the system.
  Toggling stores an override only while it differs from the system setting,
  so toggling back hands control to the system again.
*/
function toggleScheme(from: HTMLElement) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  let stored: string | null = null;
  try { stored = localStorage.getItem(KEY); } catch {}
  const shown = stored === "dark" || stored === "light" ? stored : system;
  const target = shown === "dark" ? "light" : "dark";

  const apply = () => {
    try {
      if (target === system) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, target);
    } catch {}
    if (meta) meta.content = target === system ? "light dark" : target;
  };

  /* Where supported, the new colours wipe outward from the toggle. */
  const root = document.documentElement;
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return;
  }
  const r = from.getBoundingClientRect();
  root.style.setProperty("--vt-x", `${r.left + r.width / 2}px`);
  root.style.setProperty("--vt-y", `${r.top + r.height / 2}px`);
  root.classList.add("theme-vt");
  document.startViewTransition(apply).finished.finally(() => root.classList.remove("theme-vt"));
}

export default function FooterTools() {
  return (
    <>
      <button type="button" className="text-btn" onClick={() => window.dispatchEvent(new Event("open-command-menu"))}>
        Search
      </button>
      <button type="button" className="text-btn theme-toggle" onClick={(e) => toggleScheme(e.currentTarget)}>
        <span className="to-dark">Dark<span className="sr-only"> theme</span></span>
        <span className="to-light">Light<span className="sr-only"> theme</span></span>
      </button>
    </>
  );
}
