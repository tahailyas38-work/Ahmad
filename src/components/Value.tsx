import type { CSSProperties } from "react";
import { Clock, Factory, Handshake, Store, type LucideIcon } from "lucide-react";
import { value, type ValueIcon } from "../content/site";
import { Reveal, SectionHead } from "./Reveal";

const icons: Record<ValueIcon, LucideIcon> = {
  factory: Factory,
  clock: Clock,
  store: Store,
  handshake: Handshake,
};

export function Value() {
  return (
    <section className="section value" id="value" aria-labelledby="value-heading">
      <div className="shell">
        <SectionHead id="value-heading" kicker={value.kicker} heading={value.heading} line={value.line} />
        <Reveal as="ul" className="value-grid">
          {value.items.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="value-card" style={{ "--i": i } as CSSProperties}>
                <span className="value-icon">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="value-num" aria-hidden="true">0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
