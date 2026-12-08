import { useRef, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import { thesis } from "../content/site";
import { Reveal, SectionHead } from "./Reveal";

export function Thesis() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const sector = thesis.sectors[active];
  const count = thesis.sectors.length;

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | null = null;
    if (event.key in keys) next = (active + keys[event.key] + count) % count;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="section thesis" id="thesis" aria-labelledby="thesis-heading">
      <div className="shell">
        <SectionHead id="thesis-heading" kicker={thesis.kicker} heading={thesis.heading} line={thesis.line} tone="light" />
        <Reveal className="thesis-body">
          <div className="thesis-tabs" role="tablist" aria-label="Sectors" aria-orientation="vertical" onKeyDown={onKey}>
            {thesis.sectors.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                id={`tab-${s.id}`}
                role="tab"
                type="button"
                aria-selected={i === active}
                aria-controls="thesis-panel"
                tabIndex={i === active ? 0 : -1}
                className={`thesis-tab c${i}`}
                onClick={() => setActive(i)}
              >
                <span className="tab-index" aria-hidden="true">0{i + 1}</span>
                <span className="tab-name">{s.name}</span>
                <span className="tab-weight" aria-hidden="true">{s.weight}%</span>
              </button>
            ))}
          </div>

          <div
            className={`thesis-panel c${active}`}
            id="thesis-panel"
            role="tabpanel"
            aria-labelledby={`tab-${sector.id}`}
            key={sector.id}
          >
            <div className="panel-head">
              <span className={`swatch big c${active}`} aria-hidden="true" />
              <h3>{sector.name}</h3>
              <span className="chip">{sector.stage}</span>
            </div>
            <p className="panel-thesis">{sector.thesis}</p>
            <div className="panel-cols">
              <div>
                <p className="mini-label">What I look for</p>
                <ul className="checklist">
                  {sector.lookFor.map((item) => (
                    <li key={item}>
                      <Check size={16} aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mini-label">Share of focus</p>
                <div className="focus-meter">
                  <strong>{sector.weight}%</strong>
                  <div className="alloc-bar" aria-hidden="true">
                    {thesis.sectors.map((s, i) => (
                      <span
                        key={s.id}
                        className={`alloc-seg c${i}${i === active ? " on" : ""}`}
                        style={{ flexGrow: s.weight }}
                      />
                    ))}
                  </div>
                </div>
                {sector.related.length ? (
                  <>
                    <p className="mini-label">In the portfolio</p>
                    <ul className="related">
                      {sector.related.map((name) => (
                        <li key={name}>{name}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
