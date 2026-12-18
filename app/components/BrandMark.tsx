import { siBookingdotcom, siGoogle, siMeta, siNetflix, siSamsung, siSnapchat } from "simple-icons";

const icons = {
  google: siGoogle,
  meta: siMeta,
  netflix: siNetflix,
  booking: siBookingdotcom,
  samsung: siSamsung,
  snapchat: siSnapchat,
};

export type BrandIcon = keyof typeof icons | "microsoft";

/*
  A company's own mark in its brand colour. Paths and colours come from the
  simple-icons set, except Microsoft's four squares, which are drawn here.
*/
export default function BrandMark({ icon }: { icon: BrandIcon }) {
  if (icon === "microsoft") {
    return (
      <svg viewBox="0 0 23 23" aria-hidden="true">
        <path fill="#f25022" d="M1 1h10v10H1z" />
        <path fill="#7fba00" d="M12 1h10v10H12z" />
        <path fill="#00a4ef" d="M1 12h10v10H1z" />
        <path fill="#ffb900" d="M12 12h10v10H12z" />
      </svg>
    );
  }

  const mark = icons[icon];
  /* Snapchat's yellow needs its own ground: black ghost on a yellow tile. */
  if (icon === "snapchat") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" rx="5" fill={`#${mark.hex}`} />
        <path d={mark.path} fill="#000" transform="translate(4 4) scale(0.667)" />
      </svg>
    );
  }
  return (
    <svg viewBox={icon === "samsung" ? "0 10.17 24 3.67" : "0 0 24 24"} aria-hidden="true">
      <path d={mark.path} fill={`#${mark.hex}`} />
    </svg>
  );
}
