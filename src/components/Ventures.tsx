import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ventures, type VentureGroup } from "../content/site";
import { Reveal, stagger } from "./Reveal";

type Filter = "All" | VentureGroup;

const groups: Filter[] = ["All", "Manufacturing", "Technology", "Consumer", "Sourcing", "Investment", "Parent"];

function initials(name: string) {
  return name
    .replace(/(Limited|Pakistan)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function Ventures() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = ventures.items.filter((v) => filter === "All" || v.group === filter);

  return (
    <section className="ventures" id="ventures" aria-labelledby="ventures-heading">
      <div className="shell venture-layout">
        <Reveal className="venture-copy">
          <p className="eyebrow">04 · What I've built</p>
          <h2 id="ventures-heading">
            My Businesses
            <br />
            &amp; Ventures
          </h2>
          <p>{ventures.line}</p>
          <div className="filters" role="group" aria-label="Filter ventures">
            {groups.map((g) => {
              const n = ventures.items.filter((v) => g === "All" || v.group === g).length;
              return (
                <button key={g} type="button" aria-pressed={filter === g} onClick={() => setFilter(g)}>
                  {g}
                  <span className="filter-n">{n}</span>
                </button>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {items.length} of {ventures.items.length} ventures
          </p>
        </Reveal>

        <Reveal as="ol" className="venture-list" key={filter}>
          {items.map((venture, i) => {
            const body = (
              <>
                <span className={`venture-logo g-${venture.group.toLowerCase()}`}>
                  {venture.logo ? (
                    <img src={venture.logo} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span aria-hidden="true">{initials(venture.name)}</span>
                  )}
                </span>
                <span className="venture-main">
                  <h3>{venture.name}</h3>
                  <small>
                    {venture.role}, {venture.year}
                  </small>
                  <p>{venture.summary}</p>
                </span>
                <span className="venture-end">
                  <span className="venture-group">{venture.group}</span>
                  {venture.href ? <ArrowUpRight className="venture-arrow" size={20} aria-hidden="true" /> : null}
                </span>
              </>
            );
            return (
              <li key={venture.name} style={stagger(i)}>
                {venture.href ? (
                  <a className="venture-row" href={venture.href} target="_blank" rel="noreferrer noopener">
                    {body}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="venture-row">{body}</div>
                )}
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
