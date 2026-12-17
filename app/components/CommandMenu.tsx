"use client";

import { X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type CommandItem = {
  label: string;
  href: string;
  group: string;
  keywords?: string[];
};

export default function CommandMenu({ items }: { items: CommandItem[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
      if (event.key === "Escape") setOpen(false);
    };

    const onOpenRequest = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-menu", onOpenRequest);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-menu", onOpenRequest);
    };
  }, []);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return items;

    return items.filter((item) => {
      const haystack = [item.label, item.group, ...(item.keywords || [])].join(" ").toLowerCase();
      return haystack.includes(normalized);
    });
  }, [items, query]);

  const groups = [...new Set(filtered.map((item) => item.group))];

  function goTo(href: string) {
    setOpen(false);
    setQuery("");
    router.push(href);
  }

  return (
    <>
      {open && (
        <div className="command-overlay" onClick={() => setOpen(false)}>
          <div className="command-dialog" role="dialog" aria-modal="true" aria-label="Search site" onClick={(event) => event.stopPropagation()}>
            <div className="command-input-wrap">
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pages, case studies, writing"
              />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close command menu">
                <X size={16} />
              </button>
            </div>
            <div className="command-list">
              {filtered.length === 0 && <div className="command-empty">No results.</div>}
              {groups.map((group) => (
                <div key={group} className="command-group">
                  <div className="command-group-label">{group}</div>
                  {filtered.filter((item) => item.group === group).map((item) => (
                    <button key={`${item.group}-${item.href}`} type="button" onClick={() => goTo(item.href)} className="command-item">
                      <span>{item.label}</span>
                      <small>{item.href}</small>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .command-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: color-mix(in srgb, var(--paper) 86%, transparent);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 14vh 1.25rem 2.5rem;
        }
        .command-dialog {
          inline-size: min(38rem, 100%);
          background: var(--paper);
          border: 1.5px solid var(--ink);
        }
        .command-input-wrap {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.9rem 1rem;
          border-block-end: 1.5px solid var(--ink);
        }
        .command-input-wrap input {
          flex: 1;
          min-inline-size: 0;
          border: none;
          outline: none;
          font: inherit;
          font-size: 1.125rem;
          background: transparent;
          color: var(--ink);
        }
        .command-input-wrap input::placeholder { color: var(--ink-2); }
        .command-input-wrap button {
          border: none;
          background: transparent;
          color: var(--ink);
          cursor: pointer;
          display: inline-flex;
        }
        .command-list {
          max-block-size: 26rem;
          overflow: auto;
          padding: 0.5rem 0 0.75rem;
        }
        .command-empty { padding: 1.5rem 1rem; color: var(--ink-2); }
        .command-group-label {
          padding: 0.9rem 1rem 0.3rem;
          font-family: var(--font-display), Georgia, serif;
          font-weight: 700;
        }
        .command-item {
          inline-size: 100%;
          border: none;
          background: transparent;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          padding: 0.5rem 1rem;
          color: var(--ink);
          cursor: pointer;
          text-align: start;
          font: inherit;
        }
        .command-item:hover, .command-item:focus-visible {
          background: var(--pen);
          color: #fff;
          outline: none;
        }
        .command-item small { font-size: 0.8125rem; color: var(--ink-2); white-space: nowrap; }
        .command-item:hover small, .command-item:focus-visible small { color: inherit; }
        @media (max-width: 35rem) {
          .command-item small { display: none; }
        }
      `}</style>
    </>
  );
}
