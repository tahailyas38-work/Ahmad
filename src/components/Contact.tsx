import { useState } from "react";
import { contact, emailHref, links } from "../content/site";

export function Contact() {
  const [open, setOpen] = useState(0);
  return (
    <section id="contact" className="contact light">
      <div className="c-main">
        <div className="c-head">
          <h2>
            {contact.heading}
            <span className="dot dot-dark">.</span>
          </h2>
          <p>{contact.line}</p>
        </div>
        <div className="qa-list">
          {contact.questions.map((item, k) => {
            const on = open === k;
            return (
              <div key={item.q} className={on ? "qa on" : "qa"}>
                <button type="button" aria-expanded={on} aria-controls={`qa-${k}`} onClick={() => setOpen(on ? -1 : k)}>
                  {item.q}
                  <span className="qa-icon" aria-hidden="true">
                    {on ? "–" : "+"}
                  </span>
                </button>
                {on ? (
                  <div className="qa-answer" id={`qa-${k}`}>
                    {item.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div className="btn-row">
          <a className="btn btn-gold btn-lg" href={emailHref}>
            Email me →
          </a>
          {links.linkedin ? (
            <a className="btn btn-outline btn-lg" href={links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          ) : null}
        </div>
      </div>
      <div className="c-photo">
        <img src={contact.photo} alt="" loading="lazy" />
        <p>{contact.photoLabel}</p>
      </div>
    </section>
  );
}
