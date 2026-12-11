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
      <a className="nav-mail" href={emailHref} aria-label="Email" title="Email">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="16" height="12" rx="2.5" />
          <path d="m3 6 7 5 7-5" />
        </svg>
      </a>
      <a className="btn btn-gold nav-cta" href="#contact">
        Contact
      </a>
    </header>
  );
}
