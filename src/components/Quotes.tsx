import { useRef } from "react";
import { quotes } from "../content/site";
import { Monogram } from "./Monogram";
import { useScrollVar } from "./useInView";

/**
 * The quote holds in place while the page scrolls past; its words light up
 * one by one and the photo behind slowly settles.
 */
export function Quotes() {
  const band = useRef<HTMLElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  const words = quotes.line.split(" ");

  useScrollVar(band, (p) => {
    const node = text.current;
    if (!node) return;
    const t = Math.min(1, Math.max(0, (p - 0.28) / 0.34));
    const lit = Math.round(t * words.length);
    node.querySelectorAll<HTMLElement>(".qw").forEach((el, i) => el.classList.toggle("lit", i < lit));
  });

  return (
    <section className="quote-band" ref={band} aria-label="Quote">
      <div className="quote-sticky">
        <img className="quote-bg" src={quotes.image.src} alt="" loading="lazy" />
        <div className="shell quote-inner">
          <figure>
            <blockquote>
              <p ref={text}>
                {words.map((w, i) => (
                  <span key={i}>
                    <span className="qw">{w}</span>{" "}
                  </span>
                ))}
              </p>
            </blockquote>
            <figcaption>
              <Monogram size={40} />
              <span>
                <strong>{quotes.heading}</strong>
                {quotes.role}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
