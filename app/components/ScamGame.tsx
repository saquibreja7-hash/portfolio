"use client";
import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import Tally from "./Tally";
import { Arrow } from "./icons";

type Round = { from: string; text: string; scam: boolean; why: string };

/* Six made-up messages. Three are scams and three are ordinary. */
const rounds: Round[] = [
  {
    from: "Courier update",
    text: "Your parcel is on hold. Pay the Rs 25 customs fee here to release it: bit.ly/3xPay",
    scam: true,
    why: "Couriers don't collect fees through a short link. Check the tracking number on the courier's own site.",
  },
  {
    from: "Your bank",
    text: "482913 is your OTP for a payment of Rs 1,499. Do not share this code with anyone.",
    scam: false,
    why: "This is what a real one-time password looks like. The scam starts when someone asks you to read it out.",
  },
  {
    from: "Unknown number",
    text: "Hi, it's me. I lost my phone, this is my new number. Can you send 5,000 on UPI right now? I'll explain later.",
    scam: true,
    why: "A new number plus urgency is the classic pattern. Call the old number before you send anything.",
  },
  {
    from: "Class 9B parents",
    text: "Reminder: parent-teacher meeting this Saturday at 10 am in Room 12.",
    scam: false,
    why: "No link, no payment and no pressure. It's just a notice.",
  },
  {
    from: "A friend",
    text: "Is this you in this video?? vid-share.link/a81x",
    scam: true,
    why: "A bare link with no context usually means your friend's account has been taken over. Ask them another way.",
  },
  {
    from: "Shopping app",
    text: "Your order has been delivered. Open the app to rate your experience.",
    scam: false,
    why: "It points you to the app you already have and asks for nothing.",
  },
];

function verdict(score: number) {
  if (score === rounds.length) return "A clean sheet.";
  if (score >= rounds.length - 2) return "Good instincts.";
  return "They are getting harder to spot. Have another go.";
}

export default function ScamGame() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const done = index >= rounds.length;
  const round = rounds[Math.min(index, rounds.length - 1)];
  const correct = answer !== null && answer === round.scam;

  function reset() {
    setIndex(0);
    setAnswer(null);
    setScore(0);
  }

  function choose(scam: boolean) {
    if (answer !== null || done) return;
    setAnswer(scam);
    if (scam === round.scam) setScore((s) => s + 1);
  }

  function next() {
    setAnswer(null);
    setIndex((i) => i + 1);
  }

  /* Left arrow answers "scam", right arrow answers "safe". */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (answer !== null || done) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); choose(true); }
      if (e.key === "ArrowRight") { e.preventDefault(); choose(false); }
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  });

  return (
    <>
      <div className="tile tile-ink b-game">
        <button type="button" className="tile-btn" onClick={() => { reset(); dialogRef.current?.showModal(); }}>
          <span>
            <span className="tile-label tile-title" style={{ display: "block" }}>Safe or scam?</span>
            <span className="b-sub" style={{ display: "block" }}>Six messages. Sort them in under a minute.</span>
          </span>
          <span className="game-peek" aria-hidden="true">
            <span>Your parcel is on hold. Pay the Rs 25 fee here...</span>
            <span>Reminder: parent-teacher meeting this Saturday...</span>
          </span>
          <span className="b-more" style={{ paddingBlockStart: 0 }}>
            Play <Arrow />
          </span>
        </button>
      </div>

      <Modal dialogRef={dialogRef} labelledBy="game-title" className="game">
        <header className="modal-head">
          <h1 id="game-title">Safe or scam?</h1>
          <form method="dialog">
            <button className="modal-close" aria-label="Close the game">Close</button>
          </form>
        </header>

        {!done ? (
          <>
            <p className="game-progress">
              Message {index + 1} of {rounds.length}
            </p>
            <div key={index} className={`game-card ${answer === null ? "" : correct ? "is-right" : "is-wrong"}`}>
              <p className="game-from">{round.from}</p>
              <p className="game-text">{round.text}</p>
            </div>

            {answer === null ? (
              <div className="game-actions">
                <button type="button" className="game-btn game-scam" onClick={() => choose(true)}>
                  Scam <kbd aria-hidden="true">←</kbd>
                </button>
                <button type="button" className="game-btn game-safe" onClick={() => choose(false)} autoFocus>
                  Safe <kbd aria-hidden="true">→</kbd>
                </button>
              </div>
            ) : (
              <div className="game-result" role="status">
                <p>
                  <strong>{correct ? "Correct." : "Not quite."}</strong> It&apos;s {round.scam ? "a scam" : "safe"}. {round.why}
                </p>
                <button type="button" className="btn" onClick={next} autoFocus>
                  {index + 1 === rounds.length ? "See your score" : "Next message"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="game-end" role="status">
            <p className="game-score">
              {score} of {rounds.length}
            </p>
            <Tally count={score} seed={1} />
            <p>{verdict(score)}</p>
            <div className="game-actions">
              <button type="button" className="btn" onClick={reset} autoFocus>Play again</button>
              <form method="dialog">
                <button className="btn btn-quiet">Done</button>
              </form>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
