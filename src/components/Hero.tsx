import { ArrowRight } from "lucide-react";
import { hero, proof, record, thesis } from "../content/site";
import { CountUp } from "./CountUp";
import { Monogram } from "./Monogram";

const W = 320;
const H = 150;
const PAD = { l: 8, r: 18, t: 16, b: 24 };
const MAX = 10;

function chartPoints() {
  const n = record.series.length;
  return record.series.map((d, i) => ({
    ...d,
    x: PAD.l + (i * (W - PAD.l - PAD.r)) / (n - 1),
    y: PAD.t + (1 - d.value / MAX) * (H - PAD.t - PAD.b),
  }));
}

function HeroPanel() {
  const pts = chartPoints();
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const base = H - PAD.b;
  const area = `${line} L${pts[pts.length - 1].x} ${base} L${pts[0].x} ${base} Z`;
  const last = pts[pts.length - 1];

  return (
    <figure className="hero-panel" aria-label="Companies built or backed, 2022 to 2026, and focus by sector">
      <div className="panel-top">
        <div>
          <p className="panel-label">Companies built or backed</p>
          <p className="panel-value">
            <span className="hero-count">9</span>
            <small>+7 since 2022</small>
          </p>
        </div>
        <Monogram size={34} className="panel-mono" />
      </div>

      <svg className="hero-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Cumulative companies: 2 in 2022, 2 in 2023, 3 in 2024, 4 in 2025, 9 in 2026.">
        <defs>
          <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--teal-400)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--teal-400)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line
            key={f}
            x1={PAD.l}
            x2={W - PAD.r}
            y1={PAD.t + f * (H - PAD.t - PAD.b)}
            y2={PAD.t + f * (H - PAD.t - PAD.b)}
            className="grid-line"
          />
        ))}
        <path d={area} fill="url(#heroArea)" className="hero-area" />
        <path d={line} className="hero-line-path" pathLength={1} />
        {pts.map((p) => (
          <g key={p.year}>
            <circle cx={p.x} cy={p.y} r={p === last ? 4.5 : 3} className={p === last ? "dot dot-last" : "dot"} />
            <text x={p.x} y={H - 6} textAnchor="middle" className="axis-label">
              {p.year}
            </text>
          </g>
        ))}
      </svg>

      <div className="panel-alloc">
        <p className="panel-label">Focus by sector</p>
        <div className="alloc-bar" aria-hidden="true">
          {thesis.sectors.map((s, i) => (
            <span key={s.id} className={`alloc-seg c${i}`} style={{ flexGrow: s.weight }} />
          ))}
        </div>
        <ul className="alloc-legend">
          {thesis.sectors.map((s, i) => (
            <li key={s.id}>
              <i className={`swatch c${i}`} aria-hidden="true" />
              {s.short}
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-heading">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="pulse" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="intro-heading">
            {hero.heading.map((part, i) => (
              <span className="line-mask" key={part}>
                <span className={`line${i === 1 ? " accent" : ""}`}>{part}</span>
              </span>
            ))}
          </h1>
          <p className="hero-line">{hero.line}</p>
          <div className="hero-actions">
            <a className="btn btn-brass" href={hero.primary.href}>
              {hero.primary.label}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href={hero.secondary.href}>
              {hero.secondary.label}
            </a>
          </div>
        </div>
        <HeroPanel />
      </div>

      <div className="shell">
        <ul className="proof" aria-label="At a glance">
          {proof.map((item) => (
            <li key={item.label}>
              <strong>
                <CountUp value={item.value} />
                {item.suffix}
              </strong>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
