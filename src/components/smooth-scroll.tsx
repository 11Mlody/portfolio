"use client";

import { useEffect } from "react";

// Płynne przewijanie kółkiem myszy bez zewnętrznych zależności:
// wheel akumuluje cel, a scroll dojeżdża do niego płynnie (lerp) w pętli rAF.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = window.scrollY;
    let current = window.scrollY;
    let rafId = 0;
    let running = false;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const step = () => {
      current += (target - current) * 0.075;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        running = false;
        return;
      }
      window.scrollTo(0, current);
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom zostawiamy przeglądarce
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 33; // linie (Firefox)
      else if (e.deltaMode === 2) delta *= window.innerHeight; // strony
      target = Math.min(Math.max(target + delta, 0), maxScroll());
      if (!running) {
        running = true;
        current = window.scrollY;
        rafId = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      // przewijanie inną drogą (klawiatura, touch, scrollbar) — synchronizujemy cel
      if (!running) {
        target = window.scrollY;
        current = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
}
