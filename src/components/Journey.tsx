import { useRef, useState } from "react";
import { journey } from "../content/site";
import { Reveal } from "./Reveal";
import { useScrollVar } from "./useInView";

/** A sticky photo beside the chapters; a line fills and the active chapter lights up as you scroll. */
export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const count = journey.chapters.length;

  useScrollVar(listRef, (p) => {
    // The list is "read" between 25% and 70% of its scroll range.
    const t = Math.min(0.999, Math.max(0, (p - 0.25) / 0.45));
    listRef.current?.style.setProperty("--fill", t.toFixed(3));
    setActive(Math.floor(t * count));
  });
  useScrollVar(sectionRef);

  return (
    <section className="journey" id="journey" aria-labelledby="journey-heading" ref={sectionRef}>
      <div className="journey-split">
        <figure className="journey-media">
          <img
            src={journey.image.src}
            alt=""
            width={journey.image.width}
            height={journey.image.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="journey-counter" aria-hidden="true">
            <span className="journey-counter-now" key={active}>
              0{active + 1}
            </span>
            <span>/ 0{count}</span>
          </figcaption>
        </figure>
        <div className="journey-copy">
          <Reveal>
            <p className="eyebrow">02 · How it started</p>
            <h2 id="journey-heading">{journey.heading}</h2>
            <p className="journey-line">{journey.line}</p>
          </Reveal>
          <ol className="chapters" ref={listRef}>
            {journey.chapters.map((chapter, i) => (
              <li key={chapter.index} className={i <= active ? "is-on" : ""} aria-current={i === active ? "step" : undefined}>
                <span className="chapter-num">{chapter.index}</span>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                  <ul className="chips" aria-label="Ventures">
                    {chapter.ventures.map((v) => (
                      <li key={v}>{v}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
