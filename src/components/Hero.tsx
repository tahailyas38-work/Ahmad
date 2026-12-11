import { hero } from "../content/site";
import { MARK_PATHS, MARK_VIEWBOX } from "./Mark";

export function Hero() {
  return (
    <div id="top" className="pin hero-pin" data-pin="hero">
      <div className="stick">
        <section className="hero">
          <div className="hero-card" data-hero-card>
            <div className="hero-copy">
              <h1>
                {hero.title}
                <span className="dot">.</span>
              </h1>
              <p>{hero.line}</p>
              <div className="btn-row">
                <a className="btn btn-gold btn-lg" href={hero.primary.href}>
                  {hero.primary.label} <span aria-hidden="true">→</span>
                </a>
                <a className="btn btn-ghost btn-lg" href={hero.secondary.href}>
                  {hero.secondary.label}
                </a>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <svg className="hero-mark" viewBox={MARK_VIEWBOX}>
                {MARK_PATHS.map((d) => (
                  <path key={d} d={d} pathLength={1} />
                ))}
              </svg>
              {hero.tags.map((t) => (
                <span
                  key={t.label}
                  className="hero-tag"
                  style={{ left: `${(t.x / 620) * 100}%`, top: `${(t.y / 620) * 100}%`, rotate: `${t.r}deg` }}
                >
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
