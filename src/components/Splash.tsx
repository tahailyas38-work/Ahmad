import { useCallback, useEffect, useRef, useState } from "react";
import { hero, person } from "../content/site";
import { prefersReducedMotion } from "./useInView";

const KEY = "aa-splash-seen";
const TOTAL = 2000;

/** Show the splash once per browser session, and never under reduced motion. */
export function shouldShowSplash() {
  if (typeof window === "undefined" || prefersReducedMotion()) return false;
  try {
    return !window.sessionStorage.getItem(KEY);
  } catch {
    return false;
  }
}

/**
 * A short opening: the monogram draws itself, the name rises and a counter
 * runs to 100, then the panel lifts away to reveal the hero. Click or press
 * any key to skip. Purely decorative, so hidden from assistive tech.
 */
export function Splash({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    setCount(100);
    setLeaving(true);
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch {
      /* private mode */
    }
    onDone();
    window.setTimeout(() => {
      setGone(true);
      document.documentElement.classList.remove("is-splash");
    }, 1000);
  }, [onDone]);

  useEffect(() => {
    document.documentElement.classList.add("is-splash");
    const start = Date.now();
    const id = window.setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / TOTAL);
      setCount(Math.round((1 - Math.pow(1 - t, 2.2)) * 100));
      if (t >= 1) {
        window.clearInterval(id);
        window.setTimeout(finish, 250);
      }
    }, 30);
    const skip = () => finish();
    window.addEventListener("keydown", skip);
    return () => {
      window.clearInterval(id);
      window.removeEventListener("keydown", skip);
      document.documentElement.classList.remove("is-splash");
    };
  }, [finish]);

  if (gone) return null;

  return (
    <div className={`splash${leaving ? " is-leaving" : ""}`} aria-hidden="true" onClick={finish}>
      <div className="splash-center">
        <svg className="splash-mark" viewBox="0 0 40 40" width="72" height="72">
          <path d="M6.5 30 L13.5 10 L20.5 30 M17.5 30 L24.5 10 L33.5 30" pathLength={1} className="sm-a" />
          <path d="M9.5 23.5 L17 21.5 L23 22.5 L31 18.5" pathLength={1} className="sm-b" />
        </svg>
        <p className="splash-name">
          {person.fullName.split(" ").map((w, i) => (
            <span key={w} className="sn-line">
              <span style={{ animationDelay: `${0.45 + i * 0.12}s` }}>{w}</span>
            </span>
          ))}
        </p>
        <p className="splash-role">{hero.heading}</p>
      </div>
      <div className="splash-foot">
        <span className="splash-areas">{hero.areas.join("  ·  ")}</span>
        <span className="splash-count">{String(count).padStart(3, "0")}</span>
      </div>
      <span className="splash-bar" style={{ transform: `scaleX(${count / 100})` }} />
    </div>
  );
}
