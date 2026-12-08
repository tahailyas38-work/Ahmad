import type { CSSProperties } from "react";
import { approach } from "../content/site";
import { Reveal, SectionHead } from "./Reveal";

export function Approach() {
  return (
    <section className="section approach" id="process" aria-labelledby="process-heading">
      <div className="shell">
        <SectionHead id="process-heading" kicker={approach.kicker} heading={approach.heading} line={approach.line} />
        <Reveal as="ol" className="steps">
          {approach.steps.map((s, i) => (
            <li key={s.step} className="step" style={{ "--i": i } as CSSProperties}>
              <span className="step-num" aria-hidden="true">{s.step}</span>
              <p className="step-time">{s.time}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </Reveal>
        <Reveal as="dl" className="terms">
          {approach.terms.map((t, i) => (
            <div key={t.label} style={{ "--i": i } as CSSProperties}>
              <dt>{t.label}</dt>
              <dd>{t.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
