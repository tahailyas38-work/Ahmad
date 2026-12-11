import { emailHref, places } from "../content/site";

export function Places() {
  return (
    <section id="places" className="places light">
      <div className="p-frame" aria-hidden="true">
        {places.photos.map((p, k) => (
          <div
            key={k}
            className="p-photo"
            data-speed={p.s}
            style={{
              left: `${(p.x / 1440) * 100}%`,
              top: `${(p.y / 960) * 100}%`,
              width: `calc(${p.w} * var(--u))`,
              height: `calc(${p.h} * var(--u))`,
              rotate: `${p.r}deg`,
            }}
          >
            <img src={p.photo} alt="" loading="lazy" />
          </div>
        ))}
      </div>
      <div className="p-copy">
        <h2>
          {places.heading}
          <span className="dot dot-dark">.</span>
        </h2>
        <p>{places.line}</p>
        <a className="btn btn-gold btn-lg" href={emailHref}>
          {places.cta}
        </a>
      </div>
    </section>
  );
}
