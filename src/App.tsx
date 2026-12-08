import { useRef } from "react";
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
import { Ventures } from "./components/Ventures";
import { Work } from "./components/Work";
import { prefersReducedMotion } from "./components/useInView";

gsap.registerPlugin(useGSAP);

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  // Short, non-blocking intro. The page can be scrolled from the first frame.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      // Dev only: lets a hidden preview tab jump to the end of the intro.
      if (import.meta.env.DEV) (window as unknown as { __intro?: gsap.core.Timeline }).__intro = tl;
      tl
        .from(q(".site-header"), { opacity: 0, duration: 0.8 }, 0)
        .from(q(".hero-kicker"), { y: 12, opacity: 0, duration: 0.7 }, 0.1)
        .from(q(".hero h1 .line > *"), { yPercent: 105, duration: 1.1, stagger: 0.12, ease: "power4.out" }, 0.15)
        .from(q(".hero-aside > *"), { y: 18, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.5)
        .fromTo(
          q(".hero-media"),
          { clipPath: "inset(16% 5% 0% 5% round 8px)" },
          { clipPath: "inset(0% 0% 0% 0% round 8px)", duration: 1.4, ease: "power3.inOut", clearProps: "clipPath" },
          0.35,
        )
        .from(q(".hero-media img"), { scale: 1.18, duration: 1.8, ease: "power3.out" }, 0.35)
        .from(q(".hero-card"), { y: 24, opacity: 0, duration: 0.8 }, 1.1)
        .from(q(".hero-areas li, .logo-strip"), { opacity: 0, y: 10, duration: 0.6, stagger: 0.05 }, 1.2);
    },
    { scope: root },
  );

  return (
    <div ref={root}>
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
