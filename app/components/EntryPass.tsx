"use client";
import Link from "next/link";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import Modal from "./Modal";
import { Arrow } from "./icons";
import { contact } from "../site-data";

function today() {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/*
  A visitor pass you can put your name on and tear to "check in".
  A nod to the registration, ticketing and QR check-in built for TASI 2026.
  The QR code is real: it saves a contact card.
*/
export default function EntryPass({ qr }: { qr: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const passRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [torn, setTorn] = useState(false);

  function open() {
    setTorn(false);
    setDate(today());
    dialogRef.current?.showModal();
  }

  /* The pass leans a few degrees toward the pointer. */
  function tilt(e: PointerEvent<HTMLDivElement>) {
    const pass = passRef.current;
    if (!pass || e.pointerType !== "mouse") return;
    const r = pass.getBoundingClientRect();
    pass.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width) * 2 - 1) * 5}deg`);
    pass.style.setProperty("--rx", `${(((e.clientY - r.top) / r.height) * 2 - 1) * -4}deg`);
  }
  function level() {
    passRef.current?.style.setProperty("--ry", "0deg");
    passRef.current?.style.setProperty("--rx", "0deg");
  }

  return (
    <>
      <div className="tile tile-sun b-pass">
        <button type="button" className="tile-btn" onClick={open}>
          <span>
            <span className="tile-label tile-title" style={{ display: "block" }}>Visitor pass</span>
            <span className="b-sub" style={{ display: "block" }}>
              I built TASI 2026&apos;s ticketing and QR check-in. Print yourself a pass.
            </span>
          </span>
          <span className="pass-mini" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="b-more" style={{ paddingBlockStart: 0 }}>
            Get your pass <Arrow />
          </span>
        </button>
      </div>

      <Modal dialogRef={dialogRef} labelledBy="pass-title" className="pass-modal">
        <header className="modal-head">
          <h1 id="pass-title">Your visitor pass</h1>
          <form method="dialog">
            <button className="modal-close" aria-label="Close the pass">Close</button>
          </form>
        </header>

        <div className="pass-stage" onPointerMove={tilt} onPointerLeave={level}>
          <div ref={passRef} className={`pass ${torn ? "is-torn" : ""}`}>
            <div className="pass-main">
              <p className="pass-kind">Visitor pass</p>
              <label className="pass-name">
                <span className="sr-only">Name on the pass</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  maxLength={24}
                  autoComplete="off"
                  autoFocus
                />
              </label>
              <dl className="pass-facts">
                <div>
                  <dt>Host</dt>
                  <dd>Saquib Jamil</dd>
                </div>
                <div>
                  <dt>Issued</dt>
                  <dd>{date}</dd>
                </div>
                <div>
                  <dt>Access</dt>
                  <dd>Work, writing, contact</dd>
                </div>
              </dl>
              {torn && <p className="pass-stamp" aria-hidden="true">Checked in</p>}
            </div>
            <div className="pass-stub">
              {qr}
              <button type="button" onClick={() => setTorn(true)} disabled={torn}>
                {torn ? "Torn" : "Tear to check in"}
              </button>
            </div>
          </div>
        </div>

        <div className="pass-after" role="status">
          {torn ? (
            <>
              <p>
                <strong>{name.trim() ? `${name.trim()}, you're checked in.` : "You're checked in."}</strong> The code on
                the stub saves my contact card to your phone. Or write to{" "}
                <a href={`mailto:${contact.email}`} className="pen-link">{contact.email}</a>.
              </p>
              <p>
                <Link href="/work/tasi-2026" className="pen-link" onClick={() => dialogRef.current?.close()}>
                  How I built the real check-in
                </Link>
              </p>
            </>
          ) : (
            <p>Type a name, then tear the stub along the dotted line.</p>
          )}
        </div>
      </Modal>
    </>
  );
}
