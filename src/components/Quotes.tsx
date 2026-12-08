import { useRef } from "react";
import { quotes } from "../content/site";
import { Monogram } from "./Monogram";
import { useInView, useScrollVar } from "./useInView";

export function Quotes() {
  const bandRef = useRef<HTMLElement>(null);
  const [quoteRef, inView] = useInView<HTMLQuoteElement>(0.35);
  useScrollVar(bandRef);
  const words = quotes.line.split(" ");

  return (
    <section className="quote-band" aria-labelledby="quote-heading" ref={bandRef}>
      <img
        className="quote-bg"
        src={quotes.image.src}
        alt=""
        width={quotes.image.width}
        height={quotes.image.height}
        loading="lazy"
        decoding="async"
      />
      <div className="quote-veil" aria-hidden="true" />
      <blockquote ref={quoteRef} className={inView ? "is-in" : ""}>
        <span className="quote-mark" aria-hidden="true">
          “
        </span>
        <p id="quote-heading" aria-label={quotes.line}>
          {words.map((word, i) => (
            <span className="qw" key={i} style={{ transitionDelay: `${i * 55}ms` }} aria-hidden="true">
              {word}{" "}
            </span>
          ))}
        </p>
        <footer>
          <Monogram size={48} className="quote-mono" />
          <cite>
            <strong>{quotes.heading}</strong>
            <span>{quotes.role}</span>
          </cite>
        </footer>
      </blockquote>
    </section>
  );
}
