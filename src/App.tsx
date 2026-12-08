import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Journey } from "./components/Journey";
import { Milestones } from "./components/Milestones";
import { Quotes } from "./components/Quotes";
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
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(q(".hero-canvas"), { opacity: 0, duration: 1.4, ease: "power1.out" }, 0)
        .from(q(".hero h1 .char"), { yPercent: 110, opacity: 0, duration: 0.8, stagger: 0.035, ease: "power4.out" }, 0.1)
        .from(q(".hero-focus, .hero-goal"), { y: 16, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.35)
        .from(q(".hero-ticker"), { y: 12, opacity: 0, duration: 0.6 }, 0.6)
        .from(q(".hero-stats li, .hero-aside"), { y: 20, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.65)
        .from(q(".site-header"), { y: -20, opacity: 0, duration: 0.6 }, 0.7)
        .from(q(".marquee"), { opacity: 0, duration: 0.8 }, 0.9);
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
      </main>
      <Contact />
    </div>
  );
}
