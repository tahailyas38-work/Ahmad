import { useCallback, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Milestones } from "./components/Milestones";
import { Quotes } from "./components/Quotes";
import { Reach } from "./components/Reach";
import { SiteHeader } from "./components/SiteHeader";
import { Splash, shouldShowSplash } from "./components/Splash";
import { Ventures } from "./components/Ventures";
import { Work } from "./components/Work";
import { prefersReducedMotion } from "./components/useInView";

gsap.registerPlugin(useGSAP);

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);
  const [splash] = useState(shouldShowSplash);

  // The hero intro waits for the splash, or plays at once when there is none.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      tl.from(q(".hero-bg img"), { scale: 1.25, duration: 2.2, ease: "power3.out" }, 0)
        .from(q(".hero-kicker .line > *, .hero h1 .line > *"), { yPercent: 110, duration: 1.2, ease: "power4.out", stagger: 0.08 }, 0.25)
        .from(q(".hero-sub > *"), { y: 20, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.6)
        .from(q(".hero-bar > *"), { y: 12, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.85)
        .from(q(".site-header"), { y: -16, opacity: 0, duration: 0.8 }, 0.7);
      intro.current = tl;
      // Dev only: lets a hidden preview tab jump to the end of the intro.
      if (import.meta.env.DEV) (window as unknown as { __intro?: gsap.core.Timeline }).__intro = tl;
      if (!splash) tl.play();
    },
    { scope: root },
  );

  const onSplashDone = useCallback(() => {
    intro.current?.play();
  }, []);

  return (
    <div ref={root}>
      {splash ? <Splash onDone={onSplashDone} /> : null}
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Hero />
        <About />
        <Journey />
        <Work />
        <Ventures />
        <Quotes />
        <Milestones />
        <Reach />
      </main>
      <Contact />
    </div>
  );
}
