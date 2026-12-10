import { emailHref, footer, links, nav } from "../content/site";
import { Mark } from "./Mark";

export function Footer() {
  const elsewhere = [
    ...(links.linkedin ? [{ label: "LinkedIn ↗", href: links.linkedin }] : []),
    { label: "Email", href: emailHref },
  ];
  const cols = [
    { title: "Explore", items: [...nav, { label: "Contact", href: "#contact" }] },
    { title: "Elsewhere", items: elsewhere },
    { title: "Based in", items: footer.basedIn },
  ];
  return (
    <footer className="footer dark">
      <div className="f-top">
        <div className="f-lead">
          <Mark size={28} />
          <p>
            {footer.line} <span>{footer.muted}</span>
          </p>
          <a className="btn btn-gold btn-lg" href={emailHref}>
            {footer.cta}
          </a>
        </div>
        <div className="f-cols">
          {cols.map((c) => (
            <div key={c.title} className="f-col">
              <span>{c.title}</span>
              {c.items.map((i) => (
                <a key={i.label} href={i.href}>
                  {i.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="f-bar">
        <span>{footer.legal}</span>
        <a href="#top">Back to top ↑</a>
      </div>
      <p className="f-word" aria-hidden="true">
        Ahmad Amir
      </p>
    </footer>
  );
}
