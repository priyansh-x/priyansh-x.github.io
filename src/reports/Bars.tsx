import { useMemo, useState } from "react";

export type BarRow = { id: string; where: string; cost: string; why: string } & Record<string, number | string>;

const WHY: Record<string, string> = {
  base: "baseline",
  quality: "fell short",
  cost: "matched, costs more",
  price: "matched, no price",
  licence: "matched, licence",
  trap: "untuned baseline, shown for contrast",
};

const pts = (d: number) => {
  const p = Math.round(d * 1000) / 10;
  return `${p > 0 ? "+" : p < 0 ? "\u2212" : "\u00b1"}${Math.abs(p).toFixed(1)}`;
};

// Accuracy bars with a language switch. The baseline row is the one with why === "base".
const Bars = ({ rows, langs, label, top = 12 }: { rows: BarRow[]; langs: [string, string][]; label: string; top?: number }) => {
  const [lang, setLang] = useState(langs[0][0]);
  const [all, setAll] = useState(false);
  const base = rows.find((r) => r.why === "base")!;
  const v = (r: BarRow) => r[lang] as number;
  const b = v(base);
  const sorted = useMemo(() => [base, ...rows.filter((r) => r !== base).sort((x, y) => v(y) - v(x))], [lang, rows]); // eslint-disable-line react-hooks/exhaustive-deps
  const shown = all ? sorted : sorted.slice(0, top);

  return (
    <figure className="chart">
      <div className="chart-top">
        <span className="meta">{label}</span>
        <span className="seg" role="group" aria-label="Language">
          {langs.map(([k, t]) => (
            <button key={k} aria-pressed={lang === k} onClick={() => setLang(k)}>
              {t}
            </button>
          ))}
        </span>
      </div>
      <ul className="bars" style={{ ["--b" as string]: `${b * 100}%` }}>
        {shown.map((r) => (
          <li key={r.id} className={r.why}>
            <span className="bar-name">
              {r.id}
              <small>{r.where}</small>
            </span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${v(r) * 100}%` }} />
              <span className="bar-mark" />
            </span>
            <span className="bar-val">
              {v(r).toFixed(3)}
              <small>{r.why === "base" ? r.cost : `${pts(v(r) - b)} pts, ${r.cost}`}</small>
            </span>
            <span className="bar-why">{WHY[r.why]}</span>
          </li>
        ))}
      </ul>
      {rows.length > top && (
        <button className="more" onClick={() => setAll(!all)}>
          {all ? `show the top ${top}` : `show all ${rows.length} models`}
        </button>
      )}
      <figcaption className="meta">
        The line is the baseline. Gap in percentage points; cost in rupees per 1,000 requests. Self-hosted cost uses
        pord&rsquo;s default GPU table, not a measured bill.
      </figcaption>
    </figure>
  );
};

export default Bars;
