/*
  Draws `count` pen strokes as five-bar gates. Each <i> is one gate (or the
  leftover one to four strokes), masked with a hand-wobbled shape from
  globals.css. Decorative: the caption beside it carries the number.
*/
export default function Tally({ count, seed = 0 }: { count: number; seed?: number }) {
  const gates = Math.floor(count / 5);
  const rest = count % 5;
  const marks = [];
  for (let i = 0; i < gates; i++) {
    marks.push(<i key={i} className={`t${(i * 5 + seed * 3 + ((i * i) % 7)) % 8}`} />);
  }
  if (rest > 0) marks.push(<i key="rest" className={`p${rest}${seed % 2 ? "b" : ""}`} />);
  return <div className="tally" aria-hidden="true">{marks}</div>;
}
