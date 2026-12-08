import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { work } from "../content/site";
import { Reveal } from "./Reveal";
import { prefersReducedMotion } from "./useInView";

/**
 * Six areas as large rows. On a mouse, a photo of the hovered area follows the
 * cursor with a little lag; on touch screens each row shows its photo inline.
 */
export function Work() {
  const [hover, setHover] = useState<number | null>(null);
  const list = useRef<HTMLOListElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = float.current;
    const host = list.current;
    if (!el || !host) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    const still = prefersReducedMotion();
    let frame = 0;
    const loop = () => {
      const k = still ? 1 : 0.14;
      pos.current.x += (target.current.x - pos.current.x) * k;
      pos.current.y += (target.current.y - pos.current.y) * k;
      const vx = target.current.x - pos.current.x;
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) rotate(${still ? 0 : Math.max(-8, Math.min(8, vx * 0.04))}deg)`;
      frame = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      target.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    host.addEventListener("pointermove", onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="section work" id="work" aria-labelledby="work-heading">
      <div className="shell">
        <Reveal className="head">
          <div>
            <p className="label">03 — Work</p>
            <h2 id="work-heading">{work.heading}</h2>
          </div>
          <p className="head-line">{work.line}</p>
        </Reveal>

        <ol
          ref={list}
          className={`wk-list${hover !== null ? " has-hover" : ""}`}
          onPointerLeave={() => setHover(null)}
        >
          {work.items.map((item, i) => (
            <li
              key={item.label}
              className={`wk-row${hover === i ? " is-on" : ""}`}
              onPointerEnter={() => setHover(i)}
            >
              <img className="wk-thumb" src={item.image} alt="" loading="lazy" />
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="wk-name">{item.label}</h3>
              <p className="wk-text">{item.text}</p>
              <p className="wk-through">
                {item.links.length > 0 ? item.links.join(" · ") : "Personal holdings"}
              </p>
              <ArrowUpRight className="wk-arrow" size={22} strokeWidth={1.5} aria-hidden="true" />
            </li>
          ))}
          <div ref={float} className={`wk-float${hover !== null ? " is-on" : ""}`} aria-hidden="true">
            {work.items.map((item, i) => (
              <img key={item.label} src={item.image} alt="" loading="lazy" className={hover === i ? "is-on" : undefined} />
            ))}
          </div>
        </ol>
      </div>
    </section>
  );
}
