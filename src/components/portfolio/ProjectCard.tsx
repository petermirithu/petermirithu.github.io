import type { Project } from "./data";
import { ProjectLink } from "./projectNav";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const extra = project.stack.length - 3;
  return (
    <ProjectLink
      slug={project.slug}
      className="group flex h-full flex-col border border-border bg-card outline-hidden transition-colors duration-500 hover:border-primary focus-visible:border-primary"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
        <img
          src={project.thumbnail}
          alt={`${project.name} preview`}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-0 top-0 bg-background px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-foreground">
          <span className="text-signal">{String(index + 1).padStart(2, "0")}</span> // FILE
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-signal">
          {project.badge}
        </p>
        <h3 className="mt-3 text-2xl font-black uppercase leading-none tracking-tighter transition-colors duration-500 group-hover:text-signal">
          {project.name}
        </h3>
        <p className="mt-3 font-mono text-sm text-foreground/60">{project.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-widest">
          {project.stack.slice(0, 3).map((s) => (
            <li key={s} className="border border-border px-2.5 py-1 text-foreground/70">
              {s}
            </li>
          ))}
          {extra > 0 && <li className="px-1 py-1 text-foreground/50">+{extra}</li>}
        </ul>
        <span className="mt-auto block pt-6">
          <span className="flex items-center justify-between border-t border-border pt-5 font-mono text-xs uppercase tracking-widest text-foreground/70 transition-colors duration-500 group-hover:text-signal">
            <span>VIEW PROJECT</span>
            <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
          </span>
        </span>
      </div>
    </ProjectLink>
  );
}
