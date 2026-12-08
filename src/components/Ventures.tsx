import type { PointerEvent } from "react";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ventures, type VentureGroup } from "../content/site";
import { Reveal } from "./Reveal";

type Filter = "All" | VentureGroup;
const order: VentureGroup[] = ["Manufacturing", "Sourcing", "Technology", "Consumer", "Investment", "Parent"];

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
}

/** The card's glow follows the pointer. */
function spot(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Ventures() {
  const [filter, setFilter] = useState<Filter>("All");

  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["All", ventures.items.length]]);
    for (const v of ventures.items) c.set(v.group, (c.get(v.group) ?? 0) + 1);
    return c;
  }, []);
  const filters: Filter[] = ["All", ...order.filter((g) => counts.has(g))];
  const sectors = counts.size - 1;

  return (
    <section className="section ventures dark" id="ventures" aria-labelledby="ventures-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">04 — Companies</p>
            <h2 id="ventures-heading">{ventures.heading}</h2>
          </div>
          <div className="v-summary">
            <p className="head-line">{ventures.line}</p>
            <dl>
              <div>
                <dt>Companies</dt>
                <dd>{ventures.items.length}</dd>
              </div>
              <div>
                <dt>Sectors</dt>
                <dd>{sectors}</dd>
              </div>
              <div>
                <dt>Since</dt>
                <dd>2022</dd>
              </div>
            </dl>
          </div>
        </Reveal>

        <div className="seg" role="group" aria-label="Filter by sector">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
              <span className="count-tag">{counts.get(f)}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {filter === "All" ? ventures.items.length : counts.get(filter)} companies
        </p>

        <ul className="co-grid">
          {ventures.items.map((v) => {
            const shown = filter === "All" || v.group === filter;
            const Tag = v.href ? "a" : "div";
            return (
              <li key={v.name} className={shown ? undefined : "is-out"} hidden={!shown}>
                <Tag
                  className="co"
                  onPointerMove={spot}
                  {...(v.href ? { href: v.href, target: "_blank", rel: "noreferrer" } : {})}
                >
                  <div className="co-logo">
                    {v.logo ? <img src={v.logo} alt="" loading="lazy" /> : <span>{initials(v.name)}</span>}
                    <span className="co-sector">{v.group}</span>
                    <span className="co-year">{v.year}</span>
                  </div>
                  <div className="co-body">
                    <h3>{v.name}</h3>
                    <p className="co-role">{v.role}</p>
                    <p className="co-summary">{v.summary}</p>
                  </div>
                  {v.href ? (
                    <p className="co-foot">
                      Visit website <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </p>
                  ) : null}
                </Tag>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
