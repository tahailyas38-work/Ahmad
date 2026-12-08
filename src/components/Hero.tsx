import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { contact, hero, metrics, person, ventures } from "../content/site";
import { CountUp } from "./CountUp";
import { prefersReducedMotion, useScrollVar } from "./useInView";

/** "Working in …" cycles through the areas of work. */
function AreaTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % hero.areas.length), 2600);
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
      <span className="sr-only">{hero.areas.join(", ")}</span>
    </p>
  );
}

const logos = ventures.items.filter((v) => v.logo);

export function Hero() {
  const media = useRef<HTMLDivElement>(null);
  useScrollVar(media);
  const href = contact.email ? `mailto:${contact.email}` : "#connect";

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="shell hero-top">
        <div className="hero-title">
          <p className="label hero-kicker">
            <span>{hero.focus}</span>
            <span className="kicker-rule" aria-hidden="true" />
            <span>{hero.goal}</span>
          </p>
          <h1 id="hero-heading" aria-label={`${person.fullName}, ${hero.heading}`}>
            <span className="line">
              <span>{person.fullName}</span>
            </span>
            <span className="line">
              <em>{hero.heading}</em>
            </span>
          </h1>
        </div>
        <div className="hero-aside">
          <p>{hero.line}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={href}>
              {hero.cta}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="link-arrow" href="#ventures">
              View ventures
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="hero-media" ref={media}>
          <img src="/images/quote-business.jpg" alt="" width={1280} height={720} />
          <div className="hero-card">
            <AreaTicker />
            <dl className="hero-stats">
              {metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>
                    <CountUp value={m.value} />
                    {m.suffix}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ol className="hero-areas">
          {hero.areas.map((area, i) => (
            <li key={area}>
              <a href="#work">
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                {area}
              </a>
            </li>
          ))}
        </ol>
      </div>

      <div className="logo-strip" aria-label="Companies">
        <div className="shell logo-row">
          <p className="label">Companies</p>
          <div className="marquee">
            <ul className="marquee-track">
              {[...logos, ...logos].map((v, i) => (
                <li key={`${v.name}-${i}`} aria-hidden={i >= logos.length ? true : undefined}>
                  <img src={v.logo} alt={i < logos.length ? v.name : ""} loading="lazy" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
