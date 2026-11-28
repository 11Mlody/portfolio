"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";

// Karta projektu wzorowana na antonandirene.com (ProjectItemBig):
// obraz 784x460 (proporcja 1.704) z zaokrągleniem 8px,
// pod spodem wyśrodkowany tytuł 56px/400 i opis 18px, kolor #1D1D1E.
// Dodatkowo lekki parallax obrazu: wrapper obrazu ma 116% wysokości
// i przesuwa się o max 8% wysokości karty względem środka ekranu.
export function ProjectCard({ project }: { project: Project }) {
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = imgWrapRef.current;
    if (!wrap || !project.image) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const container = wrap.parentElement;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const delta = rect.top + rect.height / 2 - window.innerHeight / 2;
      const max = rect.height * 0.08;
      const y = Math.max(-max, Math.min(max, delta * 0.1));
      wrap.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <li>
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="relative aspect-[784/460] w-full overflow-hidden rounded-[8px] bg-[#F7F7F7]">
          {project.image ? (
            <div ref={imgWrapRef} className="absolute -inset-y-[8%] will-change-transform">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#6B6B6B] uppercase">
                Podgląd {project.number} — TODO: zrzut ekranu projektu
              </span>
            </div>
          )}
        </div>
        <h3 className="mt-[29px] text-center text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] font-normal text-[#1D1D1E]">
          {project.title}
        </h3>
        <p className="mt-[14px] text-center text-[18px] leading-[1.6] font-normal text-[#1D1D1E]">
          {project.summary}
        </p>
      </Link>
    </li>
  );
}
