import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MARK_PATHS, MARK_VIEWBOX } from "./Mark";
import { reducedMotion } from "./useScrollFx";

const DRAW_MS = 1950;
const FLY_MS = 900;
const FADE_MS = 300;

/**
 * Opening screen: the mark draws and fills, then flies into its place in the hero.
 * Scrolling, tapping or pressing a key skips it.
 */
export function Splash() {
  const [show, setShow] = useState(() => !reducedMotion() && !window.location.hash);
  const bg = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLParagraphElement>(null);
  const mark = useRef<SVGSVGElement>(null);

  // Holds back the hero's own entrance until the splash leaves.
  useLayoutEffect(() => {
    if (!show) return;
    const root = document.documentElement.classList;
    root.add("splashing", "splashed");
    return () => root.remove("splashing");
  }, [show]);

  useEffect(() => {
    if (!show) return;
    let leaving = false;
    let end = 0;

    const leave = (fly: boolean) => {
      if (leaving) return;
      leaving = true;
      document.documentElement.classList.add("splash-leaving");
      const target = document.querySelector(".hero-mark")?.getBoundingClientRect();
      const from = mark.current?.getBoundingClientRect();
      const canFly = fly && target?.width && from && target.top >= 0 && target.bottom <= window.innerHeight;
      const ms = canFly ? FLY_MS : FADE_MS;
      const opts: KeyframeAnimationOptions = { duration: ms, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "forwards" };
      bg.current?.animate({ opacity: [1, 0] }, opts);
      name.current?.animate({ opacity: [1, 0] }, { ...opts, duration: FADE_MS });
      if (canFly) {
        const x = target.left - from.left;
        const y = target.top - from.top;
        mark.current?.animate({ transform: ["none", `translate(${x}px, ${y}px) scale(${target.width / from.width})`] }, opts);
      } else {
        mark.current?.animate({ opacity: [1, 0] }, opts);
      }
      end = window.setTimeout(() => setShow(false), ms);
    };

    const skip = () => leave(false);
    const start = window.setTimeout(() => leave(true), DRAW_MS);
    const events = ["wheel", "touchmove", "pointerdown", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(end);
      document.documentElement.classList.remove("splash-leaving");
      events.forEach((e) => window.removeEventListener(e, skip));
    };
  }, [show]);

  if (!show) return null;
  return (
    <div className="splash" aria-hidden="true">
      <div ref={bg} className="splash-bg" />
      <svg ref={mark} className="splash-mark" viewBox={MARK_VIEWBOX}>
        <defs>
          <clipPath id="splash-rise">
            <rect className="splash-rise" x="0" y="0" width="1700" height="1500" />
          </clipPath>
        </defs>
        <g clipPath="url(#splash-rise)" fill="#C9A46A">
          {MARK_PATHS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        {MARK_PATHS.map((d) => (
          <path key={d} className="splash-line" d={d} pathLength={1} />
        ))}
      </svg>
      <p ref={name} className="splash-name">
        Ahmad Amir
      </p>
    </div>
  );
}
