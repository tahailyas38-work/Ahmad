import { useId, useMemo, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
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

export function Ventures() {
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<string | null>(null);
  const base = useId();

  const counts = useMemo(() => {
    const c = new Map<Filter, number>([["All", ventures.items.length]]);
    for (const v of ventures.items) c.set(v.group, (c.get(v.group) ?? 0) + 1);
    return c;
  }, []);
  const filters: Filter[] = ["All", ...order.filter((g) => counts.has(g))];
  const rows = ventures.items.filter((v) => filter === "All" || v.group === filter);

  return (
    <section className="section ventures" id="ventures" aria-labelledby="ventures-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">04 — Ventures</p>
            <h2 id="ventures-heading">{ventures.heading}</h2>
          </div>
          <p className="head-line">{ventures.line}</p>
        </Reveal>

        <div className="filters" role="group" aria-label="Filter by sector">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setOpen(null);
              }}
            >
              {f}
              <span className="count-tag">{counts.get(f)}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {rows.length} {rows.length === 1 ? "company" : "companies"}
        </p>

        <div className="v-table" role="list">
          <div className="v-row v-headrow" aria-hidden="true">
            <span>Company</span>
            <span>Sector</span>
            <span>Role</span>
            <span>Since</span>
            <span />
          </div>
          {rows.map((v, i) => {
            const isOpen = open === v.name;
            const id = `${base}-${i}`;
            return (
              <div key={v.name} role="listitem" className={`v-item${isOpen ? " is-open" : ""}`} style={{ animationDelay: `${i * 45}ms` }}>
                <button
                  type="button"
                  className="v-row"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : v.name)}
                >
                  <span className="v-company">
                    <span className="v-logo">
                      {v.logo ? <img src={v.logo} alt="" loading="lazy" /> : <span>{initials(v.name)}</span>}
                    </span>
                    <span className="v-name">{v.name}</span>
                  </span>
                  <span className="v-cell" data-k="Sector">{v.group}</span>
                  <span className="v-cell" data-k="Role">{v.role}</span>
                  <span className="v-cell" data-k="Since">{v.year}</span>
                  <span className="v-toggle" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </button>
                <div id={id} className="v-detail" hidden={!isOpen}>
                  <p>{v.summary}</p>
                  {v.href ? (
                    <a className="link-arrow" href={v.href} target="_blank" rel="noreferrer">
                      Visit website
                      <ArrowUpRight size={16} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
