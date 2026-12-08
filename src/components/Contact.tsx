import type { PointerEvent } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { contact, navigation } from "../content/site";
import { Monogram } from "./Monogram";
import { Reveal } from "./Reveal";
import { prefersReducedMotion } from "./useInView";

/** The button leans gently toward the pointer. */
function magnet(event: PointerEvent<HTMLAnchorElement>) {
  if (prefersReducedMotion() || event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = (event.clientX - rect.left - rect.width / 2) * 0.18;
  const y = (event.clientY - rect.top - rect.height / 2) * 0.3;
  el.style.transform = `translate(${x}px, ${y}px)`;
}

function release(event: PointerEvent<HTMLAnchorElement>) {
  event.currentTarget.style.transform = "";
}

export function Contact() {
  const href = contact.email ? `mailto:${contact.email}` : "#connect";

  return (
    <footer className="contact" id="connect" aria-labelledby="contact-heading">
      <div className="contact-beam" aria-hidden="true" />
      <div className="contact-grid" aria-hidden="true" />
      <Reveal className="shell contact-center">
        <p className="eyebrow">06 · Get in touch</p>
        <h2 id="contact-heading">{contact.heading}</h2>
        <p className="contact-line">{contact.line}</p>
        <a className="btn btn-brass btn-lg" href={href} onPointerMove={magnet} onPointerLeave={release}>
          <Mail size={20} aria-hidden="true" />
          {contact.cta}
          <ArrowRight size={20} aria-hidden="true" />
        </a>
      </Reveal>
      <div className="site-foot">
        <div className="shell">
          <a className="foot-brand" href="#top">
            <Monogram size={28} />
            <span>{contact.signoff}</span>
          </a>
          <nav className="foot-nav" aria-label="Footer">
            {navigation.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
          <p>{contact.legal}</p>
        </div>
      </div>
    </footer>
  );
}
