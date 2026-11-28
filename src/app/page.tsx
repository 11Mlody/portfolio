"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Index", href: "/" },
  { label: "Email", href: "mailto:hello@example.com" },
  { label: "GitHub", href: "https://github.com/11Mlody" },
  { label: "LinkedIn", href: "https://www.linkedin.com" },
];

const PROJECTS = [
  { title: "Projekt 01", href: "#" },
  { title: "Projekt 02", href: "#" },
  { title: "Projekt 03", href: "#" },
  { title: "Projekt 04", href: "#" },
  { title: "Projekt 05", href: "#" },
];

function ProjectIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#5C5C5C] group-hover:text-[#E5484D]"
    >
      <rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 8h6M8 5v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });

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

        <section className="mt-6">
          <h2 className="mb-1.5 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
            Ostatnie
          </h2>
          <ul>
            {PROJECTS.map((item) => (
              <li key={item.title}>
                <a
                  href={item.href}
                  className="group flex items-center gap-2 py-1 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#1B1B1B] uppercase hover:text-[#E5484D]"
                >
                  <ProjectIcon />
                  {item.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#"
                className="group flex items-center gap-2 py-1 pl-6 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase hover:text-[#E5484D]"
              >
                View all <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </section>

        <footer className="mt-8 mb-8">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] leading-[1.5] font-normal tracking-[0.06em] text-[#6B6B6B] uppercase">
            <li>© 2026 Mateusz Podkościelny</li>
            <li aria-hidden="true">·</li>
            <li>Rev 0.1.0</li>
            <li aria-hidden="true">·</li>
            <li>
              Viewport {viewport.w}×{viewport.h}
            </li>
          </ul>
        </footer>
      </main>
    </>
  );
}
