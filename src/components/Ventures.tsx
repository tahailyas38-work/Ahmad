import { ventures } from "../content/site";

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");
const num = (k: number) => String(k + 1).padStart(2, "0");

type Props = { active: number; onPick: (k: number) => void };

export function Ventures({ active, onPick }: Props) {
  return (
    <section id="ventures" className="ventures dark">
      <div className="v-side v-intro">
        <h2>
          {ventures.heading}
          <span className="dot">.</span>
        </h2>
        <p>{ventures.line}</p>
      </div>
      <div className="v-photos">
        {ventures.items.map((v, k) => (
          <figure key={v.name} className="v-photo" data-vphoto={k}>
            <img src={v.photo} alt="" loading="lazy" />
            <figcaption className="v-caption">
              <span className="v-num">{num(k)}</span>
              <strong>{v.name}</strong>
              <span>{v.summary}</span>
              {v.href ? (
                <a href={v.href} target="_blank" rel="noreferrer">
                  Visit {host(v.href)} ↗
                </a>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>
      <ol className="v-side v-list">
        {ventures.items.map((v, k) => {
          const on = k === active;
          return (
            <li key={v.name} className={on ? "on" : undefined}>
              <button type="button" onClick={() => onPick(k)} aria-current={on || undefined}>
                <span className="v-num">{num(k)}</span>
                <span className="v-name">{v.name}</span>
              </button>
              {on ? (
                <div className="v-detail">
                  <p>{v.summary}</p>
                  {v.href ? (
                    <a href={v.href} target="_blank" rel="noreferrer">
                      Visit {host(v.href)} ↗
                    </a>
                  ) : (
                    <span className="v-soon">Website coming soon</span>
                  )}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
