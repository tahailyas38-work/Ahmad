import { emailHref, nav } from "../content/site";
import { Mark } from "./Mark";

export function SiteHeader() {
  return (
    <header className="nav">
      <a className="nav-brand" href="#top">
        <span className="nav-mark">
          <Mark size={22} color="#F4F1EB" />
        </span>
        Ahmad Amir
      </a>
      <nav className="nav-links" aria-label="Sections">
        {nav.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn btn-gold nav-cta" href={emailHref}>
        Contact
      </a>
    </header>
  );
}
