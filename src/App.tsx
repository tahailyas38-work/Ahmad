import { useCallback, useState } from "react";
import { Companies } from "./components/Companies";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { HowIWork } from "./components/HowIWork";
import { Journey } from "./components/Journey";
import { Places } from "./components/Places";
import { Reveal } from "./components/Reveal";
import { SiteHeader } from "./components/SiteHeader";
import { Splash } from "./components/Splash";
import { Ventures } from "./components/Ventures";
import { DESKTOP, reducedMotion, useScrollFx } from "./components/useScrollFx";

export default function App() {
  const [active, setActive] = useState(0);
  useScrollFx(setActive);

  // Picking a business scrolls its photo to the middle of the screen.
  const pick = useCallback((k: number) => {
    const el = document.querySelector(`[data-vphoto="${k}"]`);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const behavior = reducedMotion() ? "auto" : "smooth";
    if (window.matchMedia(DESKTOP).matches) window.scrollBy({ top: r.top + r.height / 2 - window.innerHeight / 2, behavior });
    else el.parentElement?.scrollBy({ left: r.left + r.width / 2 - window.innerWidth / 2, behavior });
  }, []);

  return (
    <>
      <Splash />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">
        <Hero />
        <Reveal />
        <Companies />
        <Ventures active={active} onPick={pick} />
        <HowIWork />
        <Journey />
        <Places />
        <Contact />
      </main>
    </>
  );
}
