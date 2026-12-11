import { before, emailHref, how } from "../content/site";

export function HowIWork() {
  return (
    <div className="before-pin" data-pin="before">
      <section className="before dark" aria-label="Started in garments">
        {before.cards.map((c, k) => (
          <div key={c.title} className={`b-card b-card-${k}`} data-bcard data-r={c.r} style={{ rotate: `${c.r}deg` }}>
            {/* Not lazy: it starts off screen and must be there when it slides in. */}
            <img src={c.photo} alt="" />
            <div className="b-card-text">
              <span className="b-card-title">{c.title}</span>
              <span className="b-card-tag">{c.tag}</span>
            </div>
          </div>
        ))}
        <h2 className="b-title" data-btitle>
          {before.title[0]}
          <br />
          {before.title[1]}
        </h2>
      </section>
      <div className="before-gap" aria-hidden="true" />
      <section id="how" className="how light">
        <div className="how-head">
          <div>
            <h2>{how.heading}</h2>
            <p>
              {how.line} <strong>{how.strong}</strong>
            </p>
          </div>
          <a className="btn btn-gold btn-lg" href={emailHref}>
            {how.cta}
          </a>
        </div>
        <div className="how-cards">
          {how.steps.map((s, k) => (
            <article
              key={s.title}
              className="h-card"
              data-hcard
              data-r={s.r}
              style={{ zIndex: k + 1, ["--dy" as string]: `${s.dy}px`, ["--r" as string]: `${s.r}deg` }}
            >
              <span className="h-num">{String(k + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
