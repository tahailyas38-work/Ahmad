import type { CSSProperties } from "react";
import { record } from "../content/site";
import { Reveal, SectionHead } from "./Reveal";
import { useInView } from "./useInView";

export function Record() {
  const [chartRef, inView] = useInView<HTMLDivElement>(0.3);
  const max = Math.max(...record.series.map((d) => d.value));

  return (
    <section className="section record" id="record" aria-labelledby="record-heading">
      <div className="shell">
        <SectionHead id="record-heading" kicker={record.kicker} heading={record.heading} line={record.line} />
        <div className="record-grid">
          <div ref={chartRef} className={`bar-chart${inView ? " is-in" : ""}`}>
            <p className="mini-label">Companies built or backed, cumulative</p>
            <table className="sr-only">
              <caption>Companies built or backed, cumulative, by year</caption>
              <tbody>
                {record.series.map((d) => (
                  <tr key={d.year}>
                    <th scope="row">{d.year}</th>
                    <td>{d.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="bars" aria-hidden="true">
              {record.series.map((d, i) => (
                <div className="bar-col" key={d.year} style={{ "--i": i } as CSSProperties}>
                  <span className="bar-value">{d.value}</span>
                  <span
                    className={`bar${i === record.series.length - 1 ? " bar-last" : ""}`}
                    style={{ "--h": d.value / max } as CSSProperties}
                  />
                  <span className="bar-year">{d.year}</span>
                </div>
              ))}
            </div>
          </div>

          <Reveal as="ol" className="timeline">
            {record.milestones.map((m, i) => (
              <li key={m.title} style={{ "--i": i } as CSSProperties}>
                <span className="tl-year">{m.year}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
