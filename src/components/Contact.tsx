import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { contact, hero, navigation, person, ventures } from "../content/site";
import { Monogram } from "./Monogram";
import { Reveal } from "./Reveal";

export function Contact() {
  const href = contact.email ? `mailto:${contact.email}` : "#connect";

  return (
    <footer className="contact dark" id="connect" aria-labelledby="contact-heading">
      <div className="shell">
        <p className="label">07 — Contact</p>
      </div>
      <a className="cta-marquee" href={href} aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="sr-only">
          {contact.heading}
        </h2>
        <span className="cta-track" aria-hidden="true">
          {[0, 1].map((k) => (
            <span key={k}>
              {Array.from({ length: 3 }, (_, i) => (
                <span key={i} className="cta-word">
                  {contact.heading}
                  <i>→</i>
                </span>
              ))}
            </span>
          ))}
        </span>
      </a>
      <div className="shell">
        <Reveal className="contact-top">
          <p>{contact.line}</p>
          <a className="btn btn-light" href={href}>
            {contact.cta}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </Reveal>

        <div className="foot-grid">
          <div className="foot-brand">
            <Monogram size={40} />
            <p>
              <strong>{person.fullName}</strong>
              {person.role}
            </p>
          </div>
          <nav aria-label="Footer">
            <p className="label">Sections</p>
            <ul>
              {navigation.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="label">Ventures</p>
            <ul>
              {ventures.items.map((v) => (
                <li key={v.name}>
                  {v.href ? (
                    <a href={v.href} target="_blank" rel="noreferrer">
                      {v.name}
                      <ArrowUpRight size={13} aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <span>{v.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Areas</p>
            <ul>
              {hero.areas.map((a) => (
                <li key={a}>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <p>{contact.legal}</p>
          <a href="#top" className="to-top">
            Back to top
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
