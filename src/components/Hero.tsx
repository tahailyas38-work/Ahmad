import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { hero, metrics, ventures } from "../content/site";
import { CountUp } from "./CountUp";
import { HeroCanvas } from "./HeroCanvas";
import { prefersReducedMotion } from "./useInView";

function AreaTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % hero.areas.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="hero-ticker">
      <span className="ticker-dot" aria-hidden="true" />
      <span className="ticker-label">Working in</span>
      <span className="ticker-window" aria-hidden="true">
        <span className="ticker-word" key={index}>
          {hero.areas[index]}
        </span>
      </span>
      <span className="sr-only">{hero.areas.join(", ")}</span>
    </p>
  );
}

function LogoMarquee() {
  const logos = ventures.items.filter((v) => v.logo);
  const row = [...logos, ...logos];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((v, i) => (
          <img key={`${v.name}-${i}`} src={v.logo} alt="" loading="lazy" decoding="async" />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-heading">
      <HeroCanvas />
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-stage">
        <div className="hero-title">
          <div className="hero-kicker">
            <p className="hero-focus">{hero.focus}</p>
            <p className="hero-goal">{hero.goal}</p>
          </div>
          <h1 id="intro-heading" aria-label={hero.heading}>
            {hero.heading.split("").map((ch, i) => (
              <span className="char" key={i} aria-hidden="true">
                {ch}
              </span>
            ))}
          </h1>
          <AreaTicker />
        </div>
        <div className="hero-lower">
          <ul className="hero-stats">
            {metrics.map((metric) => (
              <li key={metric.label}>
                <strong>
                  <CountUp value={metric.value} />
                  {metric.suffix}
                </strong>
                <span>{metric.label}</span>
              </li>
            ))}
          </ul>
          <div className="hero-aside">
            <p className="hero-line">{hero.line}</p>
            <a className="btn btn-brass" href="#connect">
              {hero.cta}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <LogoMarquee />
    </section>
  );
}
