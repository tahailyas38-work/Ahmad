import { journey } from "../content/site";

export function Journey() {
  return (
    <div id="journey" className="pin journey-pin" data-pin="journey">
      <div className="stick light">
        <section className="journey">
          <div className="j-head">
            <h2>
              {journey.heading}
              <span className="dot dot-dark">.</span>
            </h2>
            <p>{journey.line}</p>
          </div>
          <div className="j-track-wrap">
            <div className="j-track" data-jtrack>
              {journey.items.map((m) => (
                <article key={m.title} className="j-card">
                  <img src={m.photo} alt="" loading="lazy" />
                  <div className="j-card-text">
                    <span className="j-year">{m.year}</span>
                    <h3>{m.title}</h3>
                    <p>{m.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
