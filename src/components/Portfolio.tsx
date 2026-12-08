import type { CSSProperties } from "react";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { portfolio, type Role } from "../content/site";
import { Reveal, SectionHead } from "./Reveal";

type Filter = "All" | Role;
const filters: { id: Filter; label: string }[] = [
  { id: "All", label: "All" },
  { id: "Founder", label: "Founded" },
  { id: "Director", label: "Built & run" },
  { id: "Investor", label: "Invested" },
];

function initials(name: string) {
  return name
    .replace(/(Limited|Pakistan)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const items = portfolio.items.filter((v) => filter === "All" || v.role === filter);

  return (
    <section className="section portfolio" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="shell">
        <div className="portfolio-head">
          <SectionHead id="portfolio-heading" kicker={portfolio.kicker} heading={portfolio.heading} line={portfolio.line} />
          <div className="filters" role="group" aria-label="Filter by role">
            {filters.map((f) => {
              const n = portfolio.items.filter((v) => f.id === "All" || v.role === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                  <span className="filter-n">{n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <Reveal as="ul" className="venture-grid" key={filter}>
          {items.map((v, i) => {
            const body = (
              <>
                <div className={`venture-logo s-${v.sector.toLowerCase()}`}>
                  {v.logo ? (
                    <img src={v.logo} alt="" loading="lazy" decoding="async" />
                  ) : (
                    <span className="venture-initials" aria-hidden="true">{initials(v.name)}</span>
                  )}
                  <span className="venture-year">{v.year}</span>
                </div>
                <div className="venture-body">
                  <div className="venture-meta">
                    <span className={`role role-${v.role.toLowerCase()}`}>{v.role}</span>
                    <span>{v.sector}</span>
                  </div>
                  <h3>
                    {v.name}
                    {v.href ? <ArrowUpRight className="venture-arrow" size={18} aria-hidden="true" /> : null}
                  </h3>
                  <p>{v.summary}</p>
                </div>
              </>
            );
            return (
              <li key={v.name} className="venture-card" style={{ "--i": i } as CSSProperties}>
                {v.href ? (
                  <a className="venture-link" href={v.href} target="_blank" rel="noreferrer noopener">
                    {body}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <div className="venture-link">{body}</div>
                )}
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
