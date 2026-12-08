import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { contact, hero, person } from "../content/site";
import { prefersReducedMotion, useScrollVar } from "./useInView";

/** "Working in …" cycles through the areas of work with a progress line. */
function AreaTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % hero.areas.length), 2800);
    return () => window.clearInterval(id);
  }, []);
  return (
    <p className="ticker">
      <span className="ticker-label">Working in</span>
      <span className="ticker-window" aria-hidden="true">
        <span key={i} className="ticker-word">
          {hero.areas[i]}
        </span>
      </span>
      <span key={`bar-${i}`} className="ticker-bar" aria-hidden="true" />
      <span className="sr-only">{hero.areas.join(", ")}</span>
    </p>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref);
  const href = contact.email ? `mailto:${contact.email}` : "#connect";

  return (
    <section className="hero" ref={ref} aria-labelledby="hero-heading">
      <div className="hero-bg" aria-hidden="true">
        <img src={hero.image.src} alt="" width={hero.image.width} height={hero.image.height} fetchPriority="high" />
      </div>

      <div className="shell hero-content">
        <p className="hero-kicker">
          <span className="line">
            <span>{hero.heading} · Hong Kong</span>
          </span>
        </p>
        <h1 id="hero-heading">
          <span className="line">
            <span>{person.fullName}</span>
          </span>
        </h1>
        <div className="hero-sub">
          <p>{hero.line}</p>
          <a className="btn btn-light" href={href}>
            {hero.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="shell hero-bar">
        <a href="#about" className="scroll-cue">
          <ArrowDown size={15} aria-hidden="true" />
          Scroll
        </a>
        <AreaTicker />
        <p className="hero-place">Hong Kong · 22.28° N, 114.16° E</p>
      </div>
    </section>
  );
}
