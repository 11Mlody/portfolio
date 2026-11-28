import Link from "next/link";
import type { Project } from "@/data/projects";

function Meta({ project }: { project: Project }) {
  return (
    <p className="font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase">
      {project.role} · {project.year} · {project.stack.join(" · ")}
    </p>
  );
}

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block">
      <div className="mb-2 flex items-baseline gap-3">
        <span className="font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#E5484D] uppercase">
          {project.number}
        </span>
        <h3 className="text-[clamp(1.75rem,4vw,2.5rem)] leading-[1.1] font-light text-[#1B1B1B] group-hover:text-[#E5484D]">
          {project.title}
        </h3>
      </div>
      <p className="mb-2 text-[16px] leading-[1.5] font-light text-[#1B1B1B]">
        {project.summary}
      </p>
      <Meta project={project} />
      <div className="mt-4 aspect-video w-full border border-[#E6E6E6] bg-[#F7F7F7] flex items-center justify-center">
        <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#6B6B6B] uppercase">
          Podgląd {project.number} — 16:9
        </span>
      </div>
      <p className="mt-3 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase group-hover:text-[#E5484D]">
        Zobacz projekt ↗
      </p>
    </Link>
  );
}

export function ProjectRow({ project }: { project: Project }) {
  return (
    <li>
      <Link
        href={`/work/${project.slug}`}
        className="group flex items-center gap-2 py-1"
      >
        <span className="w-6 shrink-0 font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#5C5C5C] uppercase group-hover:text-[#E5484D]">
          {project.number}
        </span>
        <span className="font-mono text-[12px] leading-[1.5] font-medium tracking-[0.06em] text-[#1B1B1B] uppercase group-hover:text-[#E5484D]">
          {project.title}
        </span>
        <span className="hidden min-w-0 flex-1 truncate text-[14px] font-light text-[#5C5C5C] sm:inline">
          {project.summary}
        </span>
        <span className="ml-auto hidden shrink-0 font-mono text-[12px] leading-[1.5] tracking-[0.06em] text-[#6B6B6B] uppercase md:inline">
          {project.year}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-[#5C5C5C] group-hover:text-[#E5484D]"
        >
          ↗
        </span>
      </Link>
    </li>
  );
}
