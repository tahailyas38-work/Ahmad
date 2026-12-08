import { useRef } from "react";
import { journey } from "../content/site";
import { Reveal, stagger } from "./Reveal";
import { useInView, useScrollVar } from "./useInView";

export function Journey() {
  const media = useRef<HTMLDivElement>(null);
  useScrollVar(media);
  const [lineRef, lineIn] = useInView<HTMLOListElement>(0.25);

  return (
    <section className="section journey" id="journey" aria-labelledby="journey-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">02 — Journey</p>
            <h2 id="journey-heading">{journey.heading}</h2>
          </div>
          <p className="head-line">{journey.line}</p>
        </Reveal>

        <div className="journey-media" ref={media}>
          <img src={journey.image.src} alt="" width={journey.image.width} height={journey.image.height} loading="lazy" />
          <p className="media-caption">From the factory floor outward</p>
        </div>

        <ol ref={lineRef} className={`timeline${lineIn ? " is-in" : ""}`}>
          {journey.chapters.map((c, i) => (
            <li key={c.title} style={stagger(i)}>
              <span className="node" aria-hidden="true" />
              <p className="t-year">{c.years}</p>
              <p className="label">Chapter {c.index.padStart(2, "0")}</p>
              <h3>{c.title}</h3>
              <p className="t-text">{c.text}</p>
              <ul className="t-ventures" aria-label="Ventures">
                {c.ventures.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
