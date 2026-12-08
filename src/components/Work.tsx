import { useEffect, useId, useState } from "react";
import { Building2, Cpu, Factory, Plane, ShoppingBag, TrendingUp, type LucideIcon } from "lucide-react";
import { work, type WorkIcon } from "../content/site";
import { Reveal } from "./Reveal";
import { prefersReducedMotion, useInView } from "./useInView";

const icons: Record<WorkIcon, LucideIcon> = {
  plane: Plane,
  factory: Factory,
  cpu: Cpu,
  cart: ShoppingBag,
  building: Building2,
  trend: TrendingUp,
};

const CYCLE = 6000;

/** Auto-advance only where the detail sits beside the list, so nothing jumps on phones. */
const canCycle = () =>
  !prefersReducedMotion() && typeof window !== "undefined" && window.matchMedia("(min-width: 961px)").matches;

/**
 * Six areas as a list. The open area's detail sits beside the list on wide
 * screens and under its row on narrow ones. It advances on its own until the
 * visitor picks one.
 */
export function Work() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [ref, inView] = useInView<HTMLDivElement>(0.3);
  const base = useId();

  useEffect(() => {
    if (!auto || !inView || !canCycle()) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % work.items.length), CYCLE);
    return () => window.clearTimeout(id);
  }, [active, auto, inView]);

  const running = auto && inView && canCycle();

  return (
    <section className="section work dark" id="work" aria-labelledby="work-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">03 — Work</p>
            <h2 id="work-heading">{work.heading}</h2>
          </div>
          <p className="head-line">{work.line}</p>
        </Reveal>

        <div ref={ref} className="work-list" onPointerEnter={() => setAuto(false)}>
          {work.items.map((item, i) => {
            const Icon = icons[item.icon];
            const open = i === active;
            const panelId = `${base}-p${i}`;
            return (
              <div key={item.label} className={`work-item${open ? " is-open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => {
                      setAuto(false);
                      setActive(i);
                    }}
                  >
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="work-name">{item.label}</span>
                    <span className={`work-timer${open && running ? " run" : ""}`} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="work-panel" hidden={!open}>
                  <span className="work-icon">
                    <Icon size={26} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <p className="work-big" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="work-text">{item.text}</p>
                  {item.links.length > 0 ? (
                    <div className="work-through">
                      <p className="label">Through</p>
                      <ul>
                        {item.links.map((l) => (
                          <li key={l}>{l}</li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="work-through">
                      <p className="label">Held personally</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
