import Link from "next/link";
import type { Project } from "@/data/projects";

// Karta projektu wzorowana na antonandirene.com (ProjectItemBig):
// obraz 784x460 (proporcja 1.704) z zaokrągleniem 8px,
// pod spodem wyśrodkowany tytuł 56px/400 i opis 18px, kolor #1D1D1E.
export function ProjectCard({ project }: { project: Project }) {
  return (
    <li>
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="aspect-[784/460] w-full overflow-hidden rounded-[8px] border border-[#E6E6E6] bg-[#F7F7F7]">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="font-mono text-[12px] font-medium tracking-[0.06em] text-[#6B6B6B] uppercase">
                Podgląd {project.number} — TODO: zrzut ekranu projektu
              </span>
            </div>
          )}
        </div>
        <h3 className="mt-[29px] text-center text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] font-normal text-[#1D1D1E] group-hover:text-[#E5484D]">
          {project.title}
        </h3>
        <p className="mt-[14px] text-center text-[18px] leading-[1.6] font-normal text-[#1D1D1E]">
          {project.summary}
        </p>
      </Link>
    </li>
  );
}
