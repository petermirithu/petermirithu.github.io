import type { ReactNode } from "react";
import { CONTACT, PROJECTS } from "./data";
import { ProjectCard } from "./ProjectCard";
import { ProjectLink } from "./projectNav";

export const backLink =
  "inline-flex items-center gap-3 border border-border px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-foreground transition-colors duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground";

const arrowLink =
  "hidden border border-border px-3 py-2 text-foreground/70 transition-colors duration-500 hover:border-primary hover:text-signal sm:block";

export function ProjectDetail({
  index,
  variant,
  back,
}: {
  index: number;
  variant: "page" | "overlay";
  back: (label: ReactNode) => ReactNode;
}) {
  const project = PROJECTS[index];
  if (!project) return null;

  const total = PROJECTS.length;
  const prev = PROJECTS[(index - 1 + total) % total];
  const next = PROJECTS[(index + 1) % total];
  const others = PROJECTS.map((p, i) => ({ p, i })).filter(({ i }) => i !== index);
  const label = "font-mono text-xs uppercase tracking-[0.3em] text-signal";
  const Title = variant === "page" ? "h1" : "h2";

  return (
    <>
      <header
        className={`${variant === "page" ? "fixed left-0" : "sticky"} top-0 z-50 w-full border-b border-border bg-background/90 backdrop-blur-md`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-4 md:px-8">
          <div className="min-w-0">
            {back(
              <>
                <span aria-hidden="true">←</span> Back to projects
              </>,
            )}
          </div>
          <div className="flex shrink-0 items-center gap-4 font-mono text-xs uppercase tracking-widest">
            <p className="text-foreground/60">
              <span className="text-signal">{String(index + 1).padStart(2, "0")}</span> /{" "}
              {String(total).padStart(2, "0")}
            </p>
            {prev && (
              <ProjectLink
                slug={prev.slug}
                ariaLabel={`Previous project: ${prev.name}`}
                className={arrowLink}
              >
                ←
              </ProjectLink>
            )}
            {next && (
              <ProjectLink
                slug={next.slug}
                ariaLabel={`Next project: ${next.name}`}
                className={arrowLink}
              >
                →
              </ProjectLink>
            )}
          </div>
        </div>
      </header>

      <article
        key={project.slug}
        data-project-article
        className={`relative z-10 mx-auto max-w-7xl px-6 pb-24 md:px-8 ${variant === "page" ? "pt-32 md:pt-40" : "pt-14 md:pt-20"}`}
      >
        <p className={label}>
          SYSTEM ID: {String(index + 1).padStart(3, "0")} // {project.badge}
        </p>
        <Title className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-tighter md:text-8xl">
          {project.name}
        </Title>
        <p className="mt-6 max-w-3xl font-mono text-base text-foreground/70 md:text-xl">
          {project.tagline}
        </p>
        <div className="mt-8 h-1 w-16 bg-primary" />

        <div className="relative mt-12">
          <div className="aspect-video w-full overflow-hidden border border-border bg-secondary">
            <img
              src={project.src}
              alt={`${project.name} preview`}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="absolute -left-2 -top-2 h-6 w-6 border-l border-t border-primary" />
          <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-primary" />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
          <div>
            <h3 className={label}>Overview</h3>
            <div className="mt-6 space-y-6">
              {project.summary.map((p) => (
                <p key={p} className="text-lg leading-relaxed text-foreground/85 md:text-xl">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className={label}>Built with</h3>
              <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs uppercase tracking-widest">
                {project.stack.map((s) => (
                  <li key={s} className="border border-border px-3 py-1.5 text-foreground/80">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={label}>Links</h3>
              {project.links.length > 0 ? (
                <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-widest">
                  {project.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-primary bg-primary px-5 py-3 text-primary-foreground transition-colors duration-500 hover:bg-transparent hover:text-signal"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-6 font-mono text-sm text-foreground/60">
                  Private project. Get in touch for a walkthrough.
                </p>
              )}
            </div>
          </div>
        </div>

        {project.gallery.length > 0 && (
          <section className="mt-24">
            <h3 className={label}>Inside the build</h3>
            <div className="mt-8 space-y-8">
              {project.gallery.map((src, i) => (
                <div
                  key={src}
                  className="aspect-video w-full overflow-hidden border border-border bg-secondary"
                >
                  <img
                    src={src}
                    alt={`${project.name} screen ${i + 2}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {prev && next && (
          <nav
            aria-label="Previous and next project"
            className="mt-24 grid border border-border sm:grid-cols-2"
          >
            <ProjectLink
              slug={prev.slug}
              className="group min-w-0 p-6 transition-colors duration-500 hover:bg-foreground/[0.03] md:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                ← Previous
              </p>
              <p className="mt-4 text-2xl font-black uppercase tracking-tighter transition-colors duration-500 group-hover:text-signal md:text-4xl">
                {prev.name}
              </p>
            </ProjectLink>
            <ProjectLink
              slug={next.slug}
              className="group min-w-0 border-t border-border p-6 text-right transition-colors duration-500 hover:bg-foreground/[0.03] sm:border-l sm:border-t-0 md:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                Next →
              </p>
              <p className="mt-4 text-2xl font-black uppercase tracking-tighter transition-colors duration-500 group-hover:text-signal md:text-4xl">
                {next.name}
              </p>
            </ProjectLink>
          </nav>
        )}

        <section className="mt-24">
          <h3 className="text-3xl font-black uppercase tracking-tighter md:text-5xl">
            More projects
            <span className="mt-3 block font-mono text-sm font-normal tracking-[0.5em] text-signal">
              KEEP EXPLORING
            </span>
          </h3>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map(({ p, i }) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </section>

        <footer className="mt-24 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-border pt-8 font-mono text-xs uppercase tracking-widest">
          <a
            href={`mailto:${CONTACT.email}`}
            className="min-w-0 truncate normal-case tracking-normal text-foreground/70 transition-colors hover:text-signal"
          >
            {CONTACT.email}
          </a>
          {back(
            <>
              <span aria-hidden="true">←</span> Back
            </>,
          )}
        </footer>
      </article>
    </>
  );
}
