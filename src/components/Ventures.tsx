import { ventures } from "../content/site";

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");
const num = (k: number) => String(k + 1).padStart(2, "0");

type Props = { active: number; onPick: (k: number) => void };

export function Ventures({ active, onPick }: Props) {
  const current = ventures.items[active];
  const last = ventures.items.length - 1;
  return (
    <section id="ventures" className="ventures dark">
      <div className="v-side v-intro">
        <h2>
          {ventures.heading}
          <span className="dot">.</span>
        </h2>
        <p>{ventures.line}</p>
      </div>
      <div className="v-photos" data-vtrack>
        {ventures.items.map((v, k) => (
          <figure key={v.name} className={k === active ? "v-photo on" : "v-photo"} data-vphoto={k}>
            <img src={v.photo} alt="" loading="lazy" />
          </figure>
        ))}
      </div>
      {/* Phones: the photos swipe, and the business in the middle is described below. */}
      <div className="v-swipe">
        <div className="v-steps">
          <button type="button" onClick={() => onPick(active - 1)} disabled={active === 0} aria-label="Previous business">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m12.5 4-6 6 6 6" />
            </svg>
          </button>
          <div className="v-ticks" aria-hidden="true">
            {ventures.items.map((v, k) => (
              <span key={v.name} className={k === active ? "on" : undefined} />
            ))}
          </div>
          <button type="button" onClick={() => onPick(active + 1)} disabled={active === last} aria-label="Next business">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m7.5 4 6 6-6 6" />
            </svg>
          </button>
        </div>
        <div className="v-now" aria-live="polite">
          <h3>{current.name}</h3>
          <p key={current.name}>{current.about}</p>
          {current.href ? (
            <a href={current.href} target="_blank" rel="noreferrer">
              Visit {host(current.href)}
            </a>
          ) : null}
        </div>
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
              {v.href ? (
                <a className="v-go" href={v.href} target="_blank" rel="noreferrer" aria-label={`Visit ${host(v.href)}`} title={host(v.href)}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4.5 13.5 13.5 4.5M6 4.5h7.5V12" />
                  </svg>
                </a>
              ) : null}
              {on ? <p className="v-about">{v.about}</p> : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
