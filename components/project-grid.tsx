import Link from "next/link";
import { projects } from "@/lib/aurek";

export function ProjectGrid() {
  return (
    <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={`/work/${project.slug}`} className="group block">
            <div className="relative overflow-hidden rounded-[4px] transition-[border-radius] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:rounded-[20px]">
              <img
                src={project.image}
                alt=""
                className="aspect-[16/11] w-full scale-[1.18] object-cover transition duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-100"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-white py-1 pr-3 pl-1.5 text-[12px] text-ink">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                {project.index}
              </span>
              <span className="absolute right-3 bottom-3 translate-y-3 scale-90 rounded-full bg-accent px-3 py-1 text-[12px] text-ink opacity-0 transition duration-400 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
                View case
              </span>
            </div>
            <h3 className="mt-5 text-[28px] font-medium tracking-tight">{project.title}</h3>
            <span className="mt-2 block h-0.5 w-0 bg-accent transition-[width] duration-500 ease-out group-hover:w-12" />
            <p className="mt-3 text-[12px] uppercase tracking-[0.14em] text-white/55">
              {project.discipline}
              <span className="ml-4">{project.year}</span>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
