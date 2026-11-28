// TODO: podmienić na prawdziwe projekty Mateusza (nazwa, rok, opis, stack, linki).
// Struktura zostaje — wystarczy edytować/dodać wpisy w tablicy.

export type Project = {
  slug: string;
  number: string;
  title: string;
  year: string;
  role: string;
  stack: string[];
  summary: string;
  image?: string; // TODO: ścieżka do zrzutu ekranu projektu (karta na stronie głównej), np. "/projects/projekt-01.png"
  problem: string;
  decision: string;
  result: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "projekt-01",
    number: "01",
    title: "Projekt 01",
    year: "2026",
    role: "Frontend Developer",
    stack: ["React", "TypeScript"],
    summary: "Opis projektu — jedno zdanie, co to robi.",
    problem: "Jaki problem rozwiązuje projekt.",
    decision: "Kluczowa decyzja techniczna i dlaczego.",
    result: "Co z tego wynikło — efekt dla użytkownika lub biznesu.",
    featured: true,
  },
  {
    slug: "projekt-02",
    number: "02",
    title: "Projekt 02",
    year: "2025",
    role: "Frontend Developer",
    stack: ["Next.js", "Tailwind"],
    summary: "Opis projektu — jedno zdanie, co to robi.",
    problem: "Jaki problem rozwiązuje projekt.",
    decision: "Kluczowa decyzja techniczna i dlaczego.",
    result: "Co z tego wynikło — efekt dla użytkownika lub biznesu.",
  },
  {
    slug: "projekt-03",
    number: "03",
    title: "Projekt 03",
    year: "2025",
    role: "Frontend Developer",
    stack: ["React", "API"],
    summary: "Opis projektu — jedno zdanie, co to robi.",
    problem: "Jaki problem rozwiązuje projekt.",
    decision: "Kluczowa decyzja techniczna i dlaczego.",
    result: "Co z tego wynikło — efekt dla użytkownika lub biznesu.",
  },
  {
    slug: "projekt-04",
    number: "04",
    title: "Projekt 04",
    year: "2024",
    role: "Frontend Developer",
    stack: ["TypeScript"],
    summary: "Opis projektu — jedno zdanie, co to robi.",
    problem: "Jaki problem rozwiązuje projekt.",
    decision: "Kluczowa decyzja techniczna i dlaczego.",
    result: "Co z tego wynikło — efekt dla użytkownika lub biznesu.",
  },
  {
    slug: "projekt-05",
    number: "05",
    title: "Projekt 05",
    year: "2024",
    role: "Frontend Developer",
    stack: ["React"],
    summary: "Opis projektu — jedno zdanie, co to robi.",
    problem: "Jaki problem rozwiązuje projekt.",
    decision: "Kluczowa decyzja techniczna i dlaczego.",
    result: "Co z tego wynikło — efekt dla użytkownika lub biznesu.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
