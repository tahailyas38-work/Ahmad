import { useRef } from "react";
import { quotes } from "../content/site";
import { Monogram } from "./Monogram";
import { useInView, useScrollVar } from "./useInView";

export function Quotes() {
  const band = useRef<HTMLElement>(null);
  useScrollVar(band);
  const [ref, inView] = useInView<HTMLQuoteElement>(0.4);
  const words = quotes.line.split(" ");

  return (
    <section className="quote-band" ref={band} aria-label="Quote">
      <img className="quote-bg" src={quotes.image.src} alt="" loading="lazy" />
      <div className="shell quote-inner">
        <figure>
          <blockquote ref={ref} className={inView ? "is-in" : undefined}>
            <p>
              {words.map((w, i) => (
                <span key={i}>
                  <span className="qw" style={{ transitionDelay: `${i * 55}ms` }}>
                    {w}
                  </span>{" "}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption>
            <Monogram size={36} />
            <span>
              <strong>{quotes.heading}</strong>
              {quotes.role}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
