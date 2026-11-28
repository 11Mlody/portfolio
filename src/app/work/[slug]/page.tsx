import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== slug);

  return (
    <main className="mx-auto w-full max-w-[600px] px-6 pt-[72px] md:px-0 md:pt-[143px]">
      <Link
        href="/#projekty"
        className="font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase hover:text-[#E5484D]"
      >
        ← Wszystkie projekty
      </Link>

      <header className="mt-8 mb-6">
        <p className="font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#E5484D] uppercase">
          Projekt {project.number}
        </p>
        <h1 className="mt-2 text-[clamp(2rem,5vw,3rem)] leading-[1.05] font-light text-[#1B1B1B]">
          {project.title}
        </h1>
        <p className="mt-3 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          {project.role} · {project.year} · {project.stack.join(" · ")}
        </p>
        <p className="mt-4 text-[16px] leading-[1.5] font-light text-[#1B1B1B]">
          {project.summary}
        </p>
      </header>

      <div className="mb-8 aspect-video w-full border border-[#E6E6E6] bg-[#F7F7F7] flex items-center justify-center">
        <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#6B6B6B] uppercase">
          Podgląd {project.number} — 16:9
        </span>
      </div>

      <section className="mb-6">
        <h2 className="mb-1.5 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          Problem
        </h2>
        <p className="text-[16px] leading-[1.5] font-light text-[#1B1B1B]">{project.problem}</p>
      </section>
      <section className="mb-6">
        <h2 className="mb-1.5 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          Decyzja
        </h2>
        <p className="text-[16px] leading-[1.5] font-light text-[#1B1B1B]">{project.decision}</p>
      </section>
      <section className="mb-6">
        <h2 className="mb-1.5 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          Wynik
        </h2>
        <p className="text-[16px] leading-[1.5] font-light text-[#1B1B1B]">{project.result}</p>
      </section>

      <p className="mb-10 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] uppercase">
        {project.liveUrl && (
          <a href={project.liveUrl} className="text-[#1B1B1B] underline decoration-[#E5484D] underline-offset-4 hover:text-[#E5484D]">
            Live ↗
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} className="text-[#1B1B1B] underline decoration-[#E5484D] underline-offset-4 hover:text-[#E5484D]">
            Kod ↗
          </a>
        )}
      </p>

      <section className="mb-8">
        <h2 className="mb-1.5 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
          Kolejne
        </h2>
        <ul>
          {others.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/work/${p.slug}`}
                className="group flex items-center gap-2 py-1 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#1B1B1B] uppercase hover:text-[#E5484D]"
              >
                <span className="w-6 text-[#5C5C5C] group-hover:text-[#E5484D]">{p.number}</span>
                {p.title}
                <span aria-hidden="true" className="ml-auto text-[#5C5C5C] group-hover:text-[#E5484D]">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
