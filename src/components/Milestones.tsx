import { Award, Plane, Presentation, type LucideIcon } from "lucide-react";
import { milestones } from "../content/site";
import { Reveal, stagger } from "./Reveal";
import { prefersReducedMotion, useInView } from "./useInView";

const icons: LucideIcon[] = [Award, Plane, Presentation];
// Drawn over the photo: from Hong Kong (right) across to London (left).
const ARC = "M560 250 C 470 40, 200 40, 90 190";

export function Milestones() {
  const [ref, inView] = useInView<HTMLDivElement>(0.35);
  const animate = inView && !prefersReducedMotion();

  return (
    <section className="section milestones" id="milestones" aria-labelledby="milestones-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">05 — Recognition</p>
            <h2 id="milestones-heading">{milestones.heading}</h2>
          </div>
          <p className="head-line">{milestones.line}</p>
        </Reveal>

        <div ref={ref} className={`m-visual${inView ? " is-in" : ""}`}>
          <img src={milestones.image.src} alt={milestones.image.alt} loading="lazy" />
          <svg viewBox="0 0 650 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d={ARC} className="m-route-bg" />
            <path d={ARC} className="m-route" pathLength={1} />
            <circle cx="560" cy="250" r="5" className="m-dot" />
            <circle cx="90" cy="190" r="5" className="m-dot" />
            <circle cx="560" cy="250" r="14" className="m-ring" />
            <circle cx="90" cy="190" r="14" className="m-ring" />
            {animate ? (
              <circle r="3.5" className="m-traveller">
                <animateMotion dur="3.4s" begin="1s" repeatCount="indefinite" path={ARC} />
              </circle>
            ) : null}
          </svg>
          <p className="m-tag m-tag-hk">Hong Kong</p>
          <p className="m-tag m-tag-ldn">London</p>
          <div className="m-badge">
            <strong>CUPP</strong>
            <span>Cyberport University Partnership Programme</span>
          </div>
        </div>

        <Reveal as="ol" className="m-steps">
          {milestones.highlights.map((item, i) => {
            const Icon = icons[i] ?? Award;
            return (
              <li key={item.title} style={stagger(i)}>
                <div className="m-step-top">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="label">{item.place}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
