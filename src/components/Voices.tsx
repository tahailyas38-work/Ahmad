import type { CSSProperties } from "react";
import { insights, testimonials } from "../content/site";
import { Reveal, SectionHead } from "./Reveal";

export function Testimonials() {
  return (
    <section className="section voices" aria-labelledby="voices-heading">
      <div className="shell">
        <SectionHead id="voices-heading" kicker={testimonials.kicker} heading={testimonials.heading} />
        <Reveal as="ul" className="quote-grid">
          {testimonials.items.map((t, i) => (
            <li key={t.quote} className="quote-card" style={{ "--i": i } as CSSProperties}>
              <figure>
                <span className="quote-mark" aria-hidden="true">“</span>
                <blockquote>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  <strong>{t.role}</strong>
                  <span>{t.context}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Insights() {
  return (
    <section className="section insights" id="notes" aria-labelledby="notes-heading">
      <div className="shell">
        <SectionHead id="notes-heading" kicker={insights.kicker} heading={insights.heading} />
        <Reveal as="ul" className="note-grid">
          {insights.items.map((n, i) => (
            <li key={n.title} className={`note-card n${i}`} style={{ "--i": i } as CSSProperties}>
              <div className="note-art" aria-hidden="true">
                <svg viewBox="0 0 120 60" preserveAspectRatio="none">
                  {i === 0 ? (
                    <path d="M0 50 L20 44 L40 46 L60 30 L80 34 L100 16 L120 10" />
                  ) : i === 1 ? (
                    <>
                      <rect x="8" y="30" width="22" height="30" />
                      <rect x="49" y="18" width="22" height="42" />
                      <rect x="90" y="6" width="22" height="54" />
                    </>
                  ) : (
                    <>
                      <circle cx="30" cy="30" r="22" />
                      <circle cx="60" cy="30" r="22" />
                      <circle cx="90" cy="30" r="22" />
                    </>
                  )}
                </svg>
              </div>
              <div className="note-body">
                <p className="note-meta">
                  <span>{n.tag}</span>
                  <span>{n.read}</span>
                </p>
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
                <p className="note-soon">Full note coming soon</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
