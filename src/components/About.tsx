import { useRef } from "react";
import { about } from "../content/site";
import { Reveal, stagger } from "./Reveal";
import { useScrollVar } from "./useInView";

/** The paragraph lights up word by word as it scrolls through the view. */
export function About() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const words = about.body.split(" ");

  useScrollVar(textRef, (p) => {
    const node = textRef.current;
    if (!node) return;
    // Light the words between 20% and 60% of the scroll range.
    const t = Math.min(1, Math.max(0, (p - 0.2) / 0.4));
    const lit = Math.round(t * words.length);
    node.querySelectorAll<HTMLElement>(".w").forEach((el, i) => {
      el.classList.toggle("lit", i < lit);
    });
  });

  return (
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="shell about-inner">
        <Reveal>
          <p className="eyebrow">01 · Who I am</p>
          <h2 id="about-heading">{about.heading}</h2>
        </Reveal>
        <p className="about-body" ref={textRef}>
          {words.map((word, i) => (
            <span className="w" key={i}>
              {word}{" "}
            </span>
          ))}
        </p>
        <Reveal as="ul" className="about-tags">
          {about.tags.map((tag, i) => (
            <li key={tag} style={stagger(i)}>
              {tag}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
