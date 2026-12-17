"use client";
import { useEffect, type ReactNode, type RefObject } from "react";

/*
  A native modal <dialog>. The browser handles focus containment, Esc, the
  back gesture and returning focus to whatever opened it. closedby="any"
  adds click-outside to close; browsers without it get the same behaviour
  from the pointer check below.
*/
export default function Modal({
  dialogRef,
  labelledBy,
  className = "",
  onClose,
  children,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  labelledBy: string;
  className?: string;
  onClose?: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    const down = (e: PointerEvent) => { pressedOutside = outside(e); };
    const up = (e: PointerEvent) => { if (pressedOutside && outside(e)) dialog.close(); };
    dialog.addEventListener("pointerdown", down);
    dialog.addEventListener("pointerup", up);
    return () => {
      dialog.removeEventListener("pointerdown", down);
      dialog.removeEventListener("pointerup", up);
    };
  }, [dialogRef]);

  return (
    <dialog ref={dialogRef} className={`modal ${className}`} aria-labelledby={labelledBy} onClose={onClose} {...{ closedby: "any" }}>
      {children}
    </dialog>
  );
}
