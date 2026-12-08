import { Award, Plane, Presentation, type LucideIcon } from "lucide-react";
import { milestones } from "../content/site";
import { Reveal, stagger } from "./Reveal";
import { prefersReducedMotion, useInView } from "./useInView";

const icons: LucideIcon[] = [Award, Plane, Presentation];

// Approximate positions on a 600 × 300 equirectangular frame.
const LONDON = { x: 300, y: 64 };
const HONG_KONG = { x: 490, y: 126 };
const ARC = `M${HONG_KONG.x} ${HONG_KONG.y} Q 410 -20 ${LONDON.x} ${LONDON.y}`;

function dotGrid() {
  // A light dot field suggesting a map, kept abstract on purpose.
  const dots: { x: number; y: number }[] = [];
  for (let y = 20; y < 290; y += 14) {
    for (let x = 14; x < 590; x += 14) {
      const n = Math.sin(x * 0.021) * Math.cos(y * 0.034) + Math.sin((x + y) * 0.011);
      if (n > 0.1) dots.push({ x, y });
    }
  }
  return dots;
}

const DOTS = dotGrid();

function RouteMap() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const animate = inView && !prefersReducedMotion();

  return (
    <div ref={ref} className={`route-map${inView ? " is-in" : ""}`}>
      <svg viewBox="0 0 600 300" role="img" aria-label="Route from Hong Kong to London for the CUPP London bootcamp.">
        <g className="map-dots">
          {DOTS.map((d) => (
            <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={2} />
          ))}
        </g>
        <path d={ARC} className="route-shadow" />
        <path d={ARC} className="route-line" pathLength={1} />
        {[HONG_KONG, LONDON].map((p, i) => (
          <g key={i} className="city">
            <circle cx={p.x} cy={p.y} r={14} className="city-ring" />
            <circle cx={p.x} cy={p.y} r={5} className="city-dot" />
          </g>
        ))}
        <text x={HONG_KONG.x} y={HONG_KONG.y + 30} textAnchor="middle" className="city-label">
          Hong Kong
        </text>
        <text x={LONDON.x} y={LONDON.y + 30} textAnchor="middle" className="city-label">
          London
        </text>
        {animate ? (
          <circle r={4} className="route-traveller">
            <animateMotion dur="3.2s" begin="0.6s" repeatCount="indefinite" path={ARC} />
          </circle>
        ) : null}
      </svg>
      <div className="map-badge">
        <strong>CUPP</strong>
        <span>Cyberport University Partnership Programme</span>
      </div>
    </div>
  );
}

export function Milestones() {
  return (
    <section className="section milestones" id="milestones" aria-labelledby="milestones-heading">
      <div className="shell split">
        <div className="split-side">
          <Reveal>
            <p className="label">05 — Recognition</p>
            <h2 id="milestones-heading">{milestones.heading}</h2>
            <p className="mile-line">{milestones.line}</p>
          </Reveal>
        </div>
        <div className="split-main">
          <RouteMap />
          <Reveal as="ol" className="mile-steps">
            {milestones.highlights.map((item, i) => {
              const Icon = icons[i] ?? Award;
              return (
                <li key={item.title} style={stagger(i)}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="label mile-place">
                      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                      {item.place}
                    </p>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
