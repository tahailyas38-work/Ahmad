import { useEffect, useState } from "react";
import { reach } from "../content/site";
import { Reveal, stagger } from "./Reveal";

function timeIn(zone: string, now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = parts.find((p) => p.type === "minute")?.value ?? "00";
  const abbr =
    new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "short" })
      .formatToParts(now)
      .find((p) => p.type === "timeZoneName")?.value ?? "";
  const part = hour >= 5 && hour < 12 ? "Morning" : hour >= 12 && hour < 17 ? "Afternoon" : hour >= 17 && hour < 21 ? "Evening" : "Night";
  return { hh: String(hour).padStart(2, "0"), mm: minute, day: hour >= 7 && hour < 19, part, abbr };
}

/** Live local time in each place named in the story. */
export function Reach() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="section reach" id="reach" aria-labelledby="reach-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">06 — Reach</p>
            <h2 id="reach-heading">{reach.heading}</h2>
          </div>
          <p className="head-line">{reach.line}</p>
        </Reveal>
        <Reveal as="ul" className="places">
          {reach.places.map((p, i) => {
            const t = timeIn(p.zone, now);
            return (
              <li key={p.name} style={stagger(i)}>
                <p className="place-top">
                  <span className={`sun${t.day ? " day" : ""}`} aria-hidden="true" />
                  <span className="label">{t.part}</span>
                </p>
                <h3>{p.name}</h3>
                <p className="clock">
                  <time>
                    {t.hh}
                    <span className="colon" aria-hidden="true">:</span>
                    {t.mm}
                  </time>
                  <small>{t.abbr}</small>
                </p>
                <p className="place-note">{p.note}</p>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
