import qrcode from "qrcode-generator";
import { contact } from "../site-data";

/* A QR code that saves a contact card. Built on the server, drawn as one path. */
export function QrSvg() {
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Jamil;Saquib",
    "FN:Saquib Jamil",
    "ORG:Centre for Social Research",
    `TEL;TYPE=CELL:${contact.phone.replace(/\s/g, "")}`,
    `EMAIL:${contact.email}`,
    `URL:${contact.linkedin}`,
    "END:VCARD",
  ].join("\n");

  const qr = qrcode(0, "M");
  qr.addData(vcard);
  qr.make();
  const n = qr.getModuleCount();

  let d = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    }
  }

  return (
    <svg className="qr" viewBox={`0 0 ${n} ${n}`} role="img" aria-label="QR code with Saquib Jamil's contact card" shapeRendering="crispEdges">
      <path d={d} fill="#000" />
    </svg>
  );
}

export default function ContactQr() {
  return (
    <figure className="contact-qr">
      <QrSvg />
      <figcaption>Scan to save my contact card. I built the QR check-in for TASI 2026.</figcaption>
    </figure>
  );
}
