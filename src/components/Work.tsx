import type { PointerEvent } from "react";
import { Building2, Cpu, Plane, Shirt, ShoppingBag, TrendingUp, type LucideIcon } from "lucide-react";
import { work, type WorkIcon } from "../content/site";
import { Reveal, stagger } from "./Reveal";

const icons: Record<WorkIcon, LucideIcon> = {
  plane: Plane,
  factory: Shirt,
  cpu: Cpu,
  cart: ShoppingBag,
  building: Building2,
  trend: TrendingUp,
};

/** Cards follow the pointer with a soft light. */
function onMove(event: PointerEvent<HTMLLIElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-heading">
      <div className="shell">
        <Reveal className="section-intro">
          <p className="eyebrow">03 · What I do</p>
          <h2 id="work-heading">{work.heading}</h2>
          <p>{work.line}</p>
        </Reveal>
        <Reveal as="ul" className="work-grid">
          {work.items.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.label} className={`work-card c${i}`} style={stagger(i)} onPointerMove={onMove}>
                <span className="work-index" aria-hidden="true">0{i + 1}</span>
                <span className="work-icon">
                  <Icon aria-hidden="true" strokeWidth={1.6} size={24} />
                </span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
                {item.links.length ? (
                  <ul className="chips work-links" aria-label="Companies">
                    {item.links.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
