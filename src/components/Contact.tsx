import { ArrowRight, Check, Mail } from "lucide-react";
import { contact, navigation, person } from "../content/site";
import { Monogram } from "./Monogram";
import { Reveal } from "./Reveal";

function mail(subject: string) {
  if (!contact.email) return "#connect";
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;
}

export function Contact() {
  return (
    <footer className="contact" id="connect" aria-labelledby="contact-heading">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="shell">
        <Reveal className="contact-card">
          <div className="contact-copy">
            <p className="kicker">{contact.kicker}</p>
            <h2 id="contact-heading">{contact.heading}</h2>
            <p className="contact-line">{contact.line}</p>
          </div>
          <div className="contact-side">
            <p className="mini-label">Please include</p>
            <ul className="checklist">
              {contact.checklist.map((item) => (
                <li key={item}>
                  <Check size={16} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="contact-actions">
              <a className="btn btn-brass" href={mail("Pitch: [company name]")}>
                <Mail size={18} aria-hidden="true" />
                {contact.primary}
              </a>
              <a className="btn btn-ghost" href={mail("Co-investment")}>
                {contact.secondary}
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="site-foot">
          <a className="foot-brand" href="#top">
            <Monogram size={30} />
            <span>
              {person.fullName}
              <small>{person.role}</small>
            </span>
          </a>
          <nav className="foot-nav" aria-label="Footer">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <div className="foot-legal">
            <p>{contact.legal}</p>
            <p>{contact.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
