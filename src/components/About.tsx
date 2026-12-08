import { useRef } from "react";
import { about } from "../content/site";
import { Reveal, stagger } from "./Reveal";
import { useScrollVar } from "./useInView";

/** The statement darkens word by word as it scrolls through the view. */
export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const words = about.body.split(" ");

  useScrollVar(textRef, (p) => {
    const node = textRef.current;
    if (!node) return;
    const t = Math.min(1, Math.max(0, (p - 0.15) / 0.4));
    const lit = Math.round(t * words.length);
    node.querySelectorAll<HTMLElement>(".w").forEach((el, i) => el.classList.toggle("lit", i < lit));
  });

  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="shell split">
        <Reveal className="split-side">
          <p className="label">01 — About</p>
          <h2 id="about-heading">{about.heading}</h2>
        </Reveal>
        <div className="split-main">
          <p className="statement" ref={textRef}>
            {words.map((word, i) => (
              <span className="w" key={i}>
                {word}{" "}
              </span>
            ))}
          </p>
          <Reveal as="dl" className="facts">
            {about.facts.map((f, i) => (
              <div key={f.label} style={stagger(i)}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
