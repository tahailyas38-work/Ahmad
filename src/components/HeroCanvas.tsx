import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "./useInView";

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean };

/**
 * A quiet, drifting network: points joined by lines when close, with six
 * brighter hubs (one per area of work). The pointer gently pulls nearby points.
 */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let frame = 0;
    let running = true;
    const pointer = { x: -9999, y: -9999 };

    const seed = () => {
      const count = Math.round(Math.min(70, Math.max(28, (w * h) / 22000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: i < 6 ? 2.6 : 1.3,
        hub: i < 6,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduce) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const max = w > 700 ? 150 : 110;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < max) {
            const alpha = (1 - d / max) * (a.hub || b.hub ? 0.32 : 0.16);
            ctx.strokeStyle = a.hub || b.hub ? `rgba(217,181,110,${alpha})` : `rgba(247,245,240,${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.hub ? "rgba(217,181,110,0.95)" : "rgba(247,245,240,0.45)";
        ctx.fill();
        if (n.hub) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 8, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(217,181,110,0.12)";
          ctx.fill();
        }
      }
    };

    const step = () => {
      if (!running) return;
      for (const n of nodes) {
        const dx = pointer.x - n.x;
        const dy = pointer.y - n.y;
        const d = Math.hypot(dx, dy);
        if (d < 180 && d > 1) {
          n.vx += (dx / d) * 0.012;
          n.vy += (dy / d) * 0.012;
        }
        n.vx *= 0.985;
        n.vy *= 0.985;
        // Keep a little drift so the field never settles.
        if (Math.abs(n.vx) < 0.05) n.vx += (Math.random() - 0.5) * 0.04;
        if (Math.abs(n.vy) < 0.05) n.vy += (Math.random() - 0.5) * 0.04;
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = w + 10;
        if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10;
        if (n.y > h + 10) n.y = -10;
      }
      draw();
      frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    resize();
    window.addEventListener("resize", resize);

    // Pause when the hero is off screen.
    const io = new IntersectionObserver(([entry]) => {
      const visible = Boolean(entry?.isIntersecting);
      if (reduce) return;
      if (visible && !running) {
        running = true;
        frame = requestAnimationFrame(step);
      } else if (!visible) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    if (!reduce) {
      const host = canvas.parentElement;
      host?.addEventListener("pointermove", onMove);
      host?.addEventListener("pointerleave", onLeave);
      frame = requestAnimationFrame(step);
      return () => {
        running = false;
        cancelAnimationFrame(frame);
        io.disconnect();
        window.removeEventListener("resize", resize);
        host?.removeEventListener("pointermove", onMove);
        host?.removeEventListener("pointerleave", onLeave);
      };
    }
    return () => {
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
