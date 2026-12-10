import { reveal } from "../content/site";
import { MARK_PATHS, MARK_VIEWBOX } from "./Mark";

const repeat = (items: string[], times: number) => Array.from({ length: times }, () => items).flat().join(" · ");

/** The mark draws its outline, fills from the ground up, then the words behind it appear. */
export function Reveal() {
  return (
    <div className="pin reveal-pin" data-pin="reveal">
      <div className="stick">
        <section className="reveal" aria-label="Building from the ground up">
          <div className="reveal-box">
            <p className="reveal-row reveal-row-1" data-row="1" aria-hidden="true">
              {repeat(reveal.areas, 5)}
            </p>
            <p className="reveal-row reveal-row-2" data-row="2" aria-hidden="true">
              {repeat([reveal.line], 9)}
            </p>
            <svg className="reveal-mark" viewBox={MARK_VIEWBOX} aria-hidden="true">
              <defs>
                <clipPath id="rise">
                  <rect data-rise x="0" y="1500" width="1700" height="1500" />
                </clipPath>
              </defs>
              <g clipPath="url(#rise)">
                {MARK_PATHS.map((d) => (
                  <path key={d} d={d} fill="#C9A46A" />
                ))}
              </g>
              <g>
                {MARK_PATHS.map((d) => (
                  <path key={d} data-outline d={d} pathLength={1} fill="none" stroke="#C9A46A" strokeWidth={12} strokeLinejoin="round" />
                ))}
              </g>
            </svg>
          </div>
        </section>
      </div>
    </div>
  );
}
