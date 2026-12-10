import { statement, ventures } from "../content/site";
import { Mark } from "./Mark";

const words = (s: string) => s.split(" ");

export function Companies() {
  const logos = ventures.items;
  const strip = (hidden: boolean) =>
    logos.map((v) =>
      v.logo ? (
        <img key={v.name + hidden} src={v.logo} alt={hidden ? "" : v.name} aria-hidden={hidden || undefined} />
      ) : (
        <span key={v.name + hidden} className="logo-word" aria-hidden={hidden || undefined}>
          {v.wordmark}
        </span>
      ),
    );
  return (
    <section id="companies" className="companies dark">
      <span className="tile">
        <Mark size={26} />
      </span>
      <h2 className="statement" data-statement>
        {words(statement.lead).map((w, i) => (
          <span key={i} className="sw">
            {w}{" "}
          </span>
        ))}
        <br />
        <span className="statement-rest">{statement.rest}</span>
      </h2>
      <div className="logo-strip">
        <div className="logo-row">
          {strip(false)}
          {strip(true)}
        </div>
      </div>
    </section>
  );
}
