import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Approach } from "./components/Approach";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Record } from "./components/Record";
import { SiteHeader } from "./components/SiteHeader";
import { Thesis } from "./components/Thesis";
import { Value } from "./components/Value";
import { Insights, Testimonials } from "./components/Voices";
import { prefersReducedMotion } from "./components/useInView";

gsap.registerPlugin(useGSAP);

export default function App() {
  const root = useRef<HTMLDivElement>(null);

  // Short, non-blocking intro. The page can be scrolled from the first frame.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      const line = root.current?.querySelector(".hero-line-path");

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(q(".site-header"), { y: -24, opacity: 0, duration: 0.6 }, 0)
        .from(q(".hero-eyebrow"), { y: 14, opacity: 0, duration: 0.5 }, 0.1)
        .from(q(".hero h1 .line"), { yPercent: 110, duration: 0.9, stagger: 0.1, ease: "power4.out" }, 0.15)
        .from(q(".hero-line, .hero-actions"), { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.45)
        .from(q(".hero-panel"), { y: 28, opacity: 0, scale: 0.98, duration: 0.9 }, 0.3)
        .from(q(".hero-area"), { opacity: 0, duration: 0.8 }, 0.9)
        .from(q(".hero-chart .dot"), { scale: 0, transformOrigin: "50% 50%", duration: 0.35, stagger: 0.08 }, 0.85)
        .from(q(".hero-panel .alloc-seg"), { scaleX: 0, transformOrigin: "0 50%", duration: 0.6, stagger: 0.05 }, 0.8)
        .from(q(".proof li"), { y: 16, opacity: 0, duration: 0.5, stagger: 0.07 }, 0.7);

      if (line) {
        tl.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, 0.6);
      }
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
        <Value />
        <Thesis />
        <Portfolio />
        <Record />
        <Approach />
        <Testimonials />
        <Insights />
      </main>
      <Contact />
    </div>
  );
}
