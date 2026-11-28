"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Index", href: "/" },
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "GitHub", href: "https://github.com/11Mlody" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
];

import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects";

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [clock, setClock] = useState("");

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? scrollTop / max : 0);
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Zegar na żywo (Europe/Warsaw) — mały żywy detal w stopce
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("pl-PL", {
      timeZone: "Europe/Warsaw",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setClock(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      {/* Znaczek w rogu — monogram MP, 40x40, fixed */}
      <div
        aria-hidden="true"
        className="fixed top-2 left-2 flex h-10 w-10 items-center justify-center font-mono text-[14px] font-medium text-[#1B1B1B]"
      >
        MP
      </div>

      {/* Pasek postępu przewijania, 3px przy prawej krawędzi */}
      <div
        aria-hidden="true"
        className="fixed top-0 right-0 w-[3px] bg-[#E5484D]"
        style={{ height: `${progress * 100}%` }}
      />

      <main className="mx-auto w-full max-w-[600px] px-6 pt-[72px] md:px-0 md:pt-[143px]">
        <header>
          <h1 className="mb-2 text-[clamp(2.5rem,5.5vw,4.5rem)] leading-none font-light text-[#1B1B1B]">
            Mateusz
            <br />
            Podkościelny
          </h1>
          <p className="font-mono text-[12px] leading-[1.35] font-medium tracking-[0.08em] text-[#1B1B1B] uppercase">
            Frontend Developer
          </p>
          <p className="font-mono text-[12px] leading-[1.35] font-medium tracking-[0.08em] text-[#5C5C5C] uppercase">
            React · TypeScript
          </p>
          {/* TODO: podmienić na prawdziwe bio Mateusza */}
          <p className="mt-4 mb-4 max-w-[600px] text-[16px] leading-[1.5] font-light text-[#1B1B1B]">
            Frontend developer. Buduję interfejsy w{" "}
            <a
              href="https://github.com/11Mlody"
              className="underline decoration-[#E5484D] underline-offset-4 hover:text-[#E5484D]"
            >
              React i TypeScript
            </a>
            . Sekcję uzupełnimy Twoim tekstem.
          </p>
        </header>

        {/* Nawigacja w treści, jedna linia, rozdzielona · */}
        <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          {NAV_LINKS.map((link, i) => (
            <li key={link.label} className="flex items-center gap-6">
              {i > 0 && (
                <span aria-hidden="true" className="text-[#6B6B6B]">
                  ·
                </span>
              )}
              <a href={link.href} className="hover:text-[#1B1B1B]">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Status — mały żywy akcent pod nawigacją */}
        <p className="mt-6 flex items-center gap-2 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          <span className="relative flex h-2 w-2">
            <span
              aria-hidden="true"
              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E5484D] opacity-60"
            />
            <span
              aria-hidden="true"
              className="relative inline-flex h-2 w-2 rounded-full bg-[#E5484D]"
            />
          </span>
          Dostępny do nowych projektów
        </p>
      </main>

      {/* Sekcja projektów — karty jak na antonandirene.com, szerzej niż kolumna 600px */}
      <section
        id="projekty"
        className="mx-auto mt-16 w-full max-w-[872px] px-6 md:mt-24 md:px-11"
      >
        <h2 className="mb-8 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          Projekty
        </h2>
        <ul className="space-y-16 md:space-y-[120px]">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </ul>
      </section>

      <footer className="mx-auto mt-16 mb-8 w-full max-w-[600px] px-6 md:px-0">
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] leading-[1.5] font-normal tracking-[0.06em] text-[#6B6B6B] uppercase">
          <li>© 2026 Mateusz Podkościelny</li>
          <li aria-hidden="true">·</li>
          <li>Rev 0.1.0</li>
          <li aria-hidden="true">·</li>
          <li>
            Viewport {viewport.w}×{viewport.h}
          </li>
          <li aria-hidden="true">·</li>
          <li>Warszawa {clock}</li>
        </ul>
      </footer>
    </>
  );
}
