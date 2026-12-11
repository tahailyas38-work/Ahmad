import { useEffect, useRef } from "react";

const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export const DESKTOP = "(min-width: 900px)";
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Progress (0 → 1) through a tall pinned wrapper whose child sticks for one screen. */
const pinProgress = (el: Element | null, vh: number) => {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - vh));
};

/**
 * Every scroll-linked effect on the page, in one rAF-throttled loop.
 * Elements are found by data attributes so components stay plain markup.
 */
export function useScrollFx(onActiveVenture: (k: number) => void) {
  const active = useRef(-1);
  const cb = useRef(onActiveVenture);
  cb.current = onActiveVenture;

  useEffect(() => {
    const $ = <T extends Element>(s: string) => document.querySelector<T>(s);
    const $$ = <T extends Element>(s: string) => Array.from(document.querySelectorAll<T>(s));
    const desk = window.matchMedia(DESKTOP);
    const still = reducedMotion();

    const heroPin = $('[data-pin="hero"]');
    const heroCard = $<HTMLElement>("[data-hero-card]");
    const revealPin = $('[data-pin="reveal"]');
    const rise = $<SVGRectElement>("[data-rise]");
    const outlines = $$<SVGPathElement>("[data-outline]");
    const rows = $$<HTMLElement>("[data-row]");
    const words = $$<HTMLElement>("[data-statement] .sw");
    const statement = $<HTMLElement>("[data-statement]");
    const photos = $$<HTMLElement>("[data-vphoto]");
    const beforePin = $<HTMLElement>('[data-pin="before"]');
    const bcards = $$<HTMLElement>("[data-bcard]");
    const btitle = $<HTMLElement>("[data-btitle]");
    const how = $<HTMLElement>("#how");
    const hcards = $$<HTMLElement>("[data-hcard]");
    const jPin = $<HTMLElement>('[data-pin="journey"]');
    const jTrack = $<HTMLElement>("[data-jtrack]");
    const wall = $$<HTMLElement>("[data-speed]");

    let jDist = 0;
    const size = () => {
      const vh = window.innerHeight;
      if (jPin && jTrack) {
        if (desk.matches && !still) {
          jDist = Math.max(0, jTrack.scrollWidth - document.documentElement.clientWidth);
          jPin.style.height = `${vh + jDist}px`;
        } else {
          jDist = 0;
          jPin.style.height = "";
          jTrack.style.transform = "";
        }
      }
    };

    const tick = () => {
      const vh = window.innerHeight;
      const isDesk = desk.matches;

      // Hero: shrinks to the centre and fades until the screen is clear.
      if (heroCard) {
        const q = isDesk && !still ? pinProgress(heroPin, vh) : 0;
        heroCard.style.transform = q ? `scale(${1 - 0.82 * ease(q)})` : "";
        const o = 1 - clamp((q - 0.4) / 0.5);
        heroCard.style.opacity = String(o);
        heroCard.style.visibility = o ? "" : "hidden";
        heroCard.style.borderRadius = `${24 + q * 40}px`;
      }

      // Reveal: shares the screen with the shrinking hero on desktop, so the mark
      // starts drawing while the hero is still leaving. `s` is in screens scrolled;
      // on phones it starts as the section comes into view.
      const s = still || !revealPin ? 9 : -revealPin.getBoundingClientRect().top / vh + (isDesk ? 0 : 0.4);
      const d = clamp((s - 0.1) / 0.28);
      const f = clamp((s - 0.34) / 0.2);
      const tx = clamp((s - 0.48) / 0.18);
      const p = clamp((s - 0.2) / 1.05);
      outlines.forEach((el) => (el.style.strokeDashoffset = String(1 - d)));
      rise?.setAttribute("y", String(1480 - f * 1450));
      rows.forEach((el, k) => {
        el.style.opacity = String(tx);
        el.style.transform = `translateX(${k === 0 ? -p * 700 : p * 700 - 400}px)`;
      });

      // Statement: words light up as it rises.
      if (statement) {
        const kp = still ? 1 : clamp((vh * 0.85 - statement.getBoundingClientRect().top) / (vh * 0.6));
        const lit = Math.round(kp * words.length);
        words.forEach((w, k) => w.classList.toggle("lit", k < lit));
      }

      // Ventures: the photo nearest the middle of the screen is active.
      if (photos.length) {
        let best = 0;
        let bd = Infinity;
        photos.forEach((el, k) => {
          const r = el.getBoundingClientRect();
          const dd = Math.abs(r.top + r.height / 2 - vh / 2);
          if (dd < bd) {
            bd = dd;
            best = k;
          }
        });
        if (best !== active.current) {
          active.current = best;
          cb.current(best);
        }
      }

      // Before the company: cards drift up and turn, the title shrinks under How I work.
      if (beforePin && !still) {
        const bp = clamp(-beforePin.getBoundingClientRect().top / vh, 0, 1.5);
        bcards.forEach((c, k) => {
          c.style.transform = `translateY(${-bp * 120 * (k ? 1.4 : 1)}px)`;
          c.style.rotate = `${Number(c.dataset.r) * (1 + bp)}deg`;
        });
        if (btitle) {
          btitle.style.transform = `scale(${1 - Math.min(bp, 1) * 0.12})`;
          btitle.style.opacity = String(1 - Math.min(bp, 1) * 0.6);
        }
      }

      // How I work: cards rise into place and settle at their tilt.
      if (how && !still) {
        const hp = clamp(1 - how.getBoundingClientRect().top / vh);
        hcards.forEach((c, k) => {
          c.style.setProperty("--rise", `${(1 - hp) * (80 + k * 30)}px`);
          c.style.setProperty("--tilt", String(0.4 + hp * 0.6));
        });
      }

      // Journey: the pinned track slides sideways.
      if (jPin && jTrack && jDist) {
        jTrack.style.transform = `translateX(${-pinProgress(jPin, vh) * jDist}px)`;
      }

      // Photo wall: each photo drifts at its own speed.
      if (!still) {
        wall.forEach((el) => {
          const r = (el.offsetParent ?? el).getBoundingClientRect();
          el.style.translate = `0 ${(r.top + r.height / 2 - vh / 2) * Number(el.dataset.speed)}px`;
        });
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          tick();
        });
    };
    const onResize = () => {
      size();
      tick();
    };

    size();
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desk.addEventListener("change", onResize);
    // Images change the track width once they load.
    window.addEventListener("load", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desk.removeEventListener("change", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);
}
