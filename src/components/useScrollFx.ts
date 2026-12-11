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
    const jStick = jPin?.firstElementChild as HTMLElement | null;
    const vTrack = $<HTMLElement>("[data-vtrack]");
    const wall = $$<HTMLElement>("[data-speed]");

    // Measured from the pinned screen, not the window: a phone's window height
    // changes as its address bar slides away.
    let jDist = 0;
    let jView = 0;
    const size = () => {
      if (jPin && jTrack && jStick && !still) {
        jView = jStick.offsetHeight;
        jDist = Math.max(0, jTrack.scrollWidth - document.documentElement.clientWidth);
        jPin.style.height = `${jView + jDist}px`;
      }
    };

    let slide = -1;
    let slideAt = 0;

    const tick = () => {
      const vh = window.innerHeight;
      const isDesk = desk.matches;

      // Hero: shrinks to the centre and fades until the screen is clear.
      if (heroCard) {
        const q = still ? 0 : pinProgress(heroPin, vh);
        heroCard.style.transform = q ? `scale(${1 - 0.82 * ease(q)})` : "";
        const o = 1 - clamp((q - 0.4) / 0.5);
        heroCard.style.opacity = String(o);
        heroCard.style.visibility = o ? "" : "hidden";
        heroCard.style.borderRadius = `${24 + q * 40}px`;
      }

      // Reveal: shares the screen with the shrinking hero, so the mark starts drawing
      // while the hero is still leaving. `s` is in screens scrolled.
      const s = still || !revealPin ? 9 : -revealPin.getBoundingClientRect().top / vh;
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

      // Ventures: the photo nearest the middle of the screen is active
      // (down the page on desktop, across the swipeable row on phones).
      if (photos.length) {
        let best = 0;
        let bd = Infinity;
        photos.forEach((el, k) => {
          const r = el.getBoundingClientRect();
          const dd = isDesk ? Math.abs(r.top + r.height / 2 - vh / 2) : Math.abs(r.left + r.width / 2 - window.innerWidth / 2);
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

      // Before the company: cards slide in from their own side, then drift up and
      // turn while the title shrinks under How I work.
      if (beforePin && !still) {
        const top = beforePin.getBoundingClientRect().top / vh;
        const bp = clamp(-top, 0, 1.5);

        // The slide glides after the scroll position, so a mouse wheel's steps don't show.
        const goal = clamp((0.55 - top) / 0.85);
        const now = performance.now();
        slide = slide < 0 ? goal : slide + (goal - slide) * (1 - Math.exp(-Math.min(now - slideAt, 50) / 140));
        if (Math.abs(goal - slide) < 0.001) slide = goal;
        else onScroll();
        slideAt = now;

        const away = Math.pow(1 - slide, 3);
        bcards.forEach((c, k) => {
          // Far enough to clear the edge, tilt and all.
          const out = k ? c.offsetParent!.clientWidth - c.offsetLeft + 60 : -(c.offsetLeft + c.offsetWidth + 60);
          // On phones the cards sit above and below the title, so they part
          // instead of both rising, which would carry one across the words.
          const drift = isDesk ? -120 * (k ? 1.4 : 1) : k ? 40 : -120;
          c.style.transform = `translate(${out * away}px, ${bp * drift}px)`;
          c.style.rotate = `${Number(c.dataset.r) * (1 + bp * (isDesk ? 1 : 0.5) + away)}deg`;
        });
        if (btitle) {
          btitle.style.transform = `scale(${1 - Math.min(bp, 1) * 0.12})`;
          btitle.style.opacity = String(1 - Math.min(bp, 1) * 0.6);
        }
      }

      // How I work: cards rise into place and settle at their tilt.
      if (how && !still) {
        const top = how.getBoundingClientRect().top;
        hcards.forEach((c, k) => {
          // Stacked on phones, so there each card rises as it comes into view.
          const hp = isDesk ? clamp(1 - top / vh) : clamp((vh - top - c.offsetTop) / (vh * 0.4));
          c.style.setProperty("--rise", `${(1 - hp) * (isDesk ? 80 + k * 30 : 90)}px`);
          c.style.setProperty("--tilt", String(0.4 + hp * 0.6));
        });
      }

      // Journey: the pinned track slides sideways.
      if (jPin && jTrack && jDist) {
        jTrack.style.transform = `translateX(${-pinProgress(jPin, jView) * jDist}px)`;
      }

      // Photo wall: each photo drifts at its own speed.
      if (!still) {
        wall.forEach((el) => {
          const r = (el.offsetParent ?? el).getBoundingClientRect();
          const drift = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.speed);
          // Phones have less room around the words, so the photos stay nearer home.
          el.style.translate = `0 ${isDesk ? drift : clamp(drift * 0.2, -32, 32)}px`;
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

    // Swiping the pinned journey sideways moves it too.
    let tx0 = 0;
    let ty0 = 0;
    let sideways: boolean | null = null;
    const onTouchStart = (e: TouchEvent) => {
      tx0 = e.touches[0].clientX;
      ty0 = e.touches[0].clientY;
      sideways = null;
    };
    const onTouchMove = (e: TouchEvent) => {
      const { clientX: x, clientY: y } = e.touches[0];
      if (sideways === null) {
        if (Math.hypot(x - tx0, y - ty0) < 8) return;
        sideways = Math.abs(x - tx0) > Math.abs(y - ty0);
      }
      if (sideways && jDist) window.scrollBy({ top: tx0 - x, behavior: "instant" });
      tx0 = x;
    };

    size();
    tick();
    jTrack?.addEventListener("touchstart", onTouchStart, { passive: true });
    jTrack?.addEventListener("touchmove", onTouchMove, { passive: true });
    vTrack?.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    desk.addEventListener("change", onResize);
    // Images change the track width once they load.
    window.addEventListener("load", onResize);
    return () => {
      cancelAnimationFrame(raf);
      jTrack?.removeEventListener("touchstart", onTouchStart);
      jTrack?.removeEventListener("touchmove", onTouchMove);
      vTrack?.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      desk.removeEventListener("change", onResize);
      window.removeEventListener("load", onResize);
    };
  }, []);
}
