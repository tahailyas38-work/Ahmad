import { useEffect, useRef, useState } from "react";
import { journey } from "../content/site";
import { Reveal } from "./Reveal";

/**
 * A sticky photo frame on the left changes with the chapter in view on the
 * right: the factory, a Hong Kong street, then the port.
 */
export function Journey() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const total = journey.chapters.length;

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

        <div className="j-grid">
          <div className="j-stage" aria-hidden="true">
            <div className="j-frame">
              {journey.chapters.map((c, i) => (
                <img
                  key={c.title}
                  src={c.image.src}
                  alt=""
                  loading="lazy"
                  className={i === active ? "is-on" : i < active ? "is-past" : undefined}
                />
              ))}
              <div className="j-overlay">
                <p className="j-year">
                  <span key={active}>{journey.chapters[active]?.years}</span>
                </p>
                <p className="j-count">
                  {String(active + 1).padStart(2, "0")} <span>/ {String(total).padStart(2, "0")}</span>
                </p>
              </div>
              <div className="j-progress">
                <span style={{ transform: `scaleX(${(active + 1) / total})` }} />
              </div>
            </div>
          </div>

          <ol className="j-list">
            {journey.chapters.map((c, i) => (
              <li
                key={c.title}
                data-i={i}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className={i === active ? "is-on" : undefined}
              >
                <img className="j-inline" src={c.image.src} alt={c.image.alt} loading="lazy" />
                <p className="label">
                  Chapter {c.index.padStart(2, "0")} · {c.years}
                </p>
                <h3>{c.title}</h3>
                <p className="j-text">{c.text}</p>
                <ul className="j-ventures" aria-label="Ventures">
                  {c.ventures.map((v) => (
                    <li key={v}>{v}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
