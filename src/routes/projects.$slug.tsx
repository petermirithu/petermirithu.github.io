import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { PROJECTS } from "@/components/portfolio/data";
import { ProjectDetail, backLink } from "@/components/portfolio/ProjectDetail";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const index = PROJECTS.findIndex((p) => p.slug === params.slug);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const project = loaderData ? PROJECTS[loaderData.index] : undefined;
    if (!project) {
      return {
        meta: [{ title: "Project — Peter Mirithu" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${project.name} — Peter Mirithu`;
    const description = project.summary[0] ?? project.tagline;
    const url = `https://petermirithu.github.io/projects/${project.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:site_name", content: "Peter Mirithu Portfolio" },
        {
          property: "og:image",
          content: "https://petermirithu.github.io/peter-mirithu.jpg",
        },
        { property: "og:image:alt", content: `${project.name} by Peter Mirithu` },
        {
          name: "keywords",
          content: `Peter Mirithu, ${project.name}, ${project.stack.join(", ")}`,
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        {
          name: "twitter:image",
          content: "https://petermirithu.github.io/peter-mirithu.jpg",
        },
        { name: "twitter:image:alt", content: `${project.name} by Peter Mirithu` },
      ],
      links: [
        {
          rel: "canonical",
          href: url,
        },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "@id": `${url}#project`,
            name: project.name,
            headline: project.name,
            description,
            url,
            creator: {
              "@type": "Person",
              "@id": "https://petermirithu.github.io/#person",
              name: "Peter Mirithu",
            },
            keywords: project.stack.join(", "),
            isPartOf: {
              "@type": "WebSite",
              "@id": "https://petermirithu.github.io/#website",
            },
          }),
        },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectMissing,
  errorComponent: ProjectError,
});

function Shell({ title, text }: { title: string; text: string }) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-8 text-center text-foreground">
      <p className="font-mono text-xs tracking-[0.5em] text-signal">FILE ERROR</p>
      <h1 className="mt-6 text-4xl font-black uppercase tracking-tighter md:text-6xl">{title}</h1>
      <p className="mt-4 font-mono text-sm text-foreground/60">{text}</p>
      <Link to="/" hash="work" className={`${backLink} mt-10`}>
        ← Back to projects
      </Link>
    </main>
  );
}

function ProjectMissing() {
  return <Shell title="Project not found" text="That project file does not exist." />;
}

function ProjectError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <Shell
      title="Something went wrong"
      text="This project could not be opened. Please try again."
    />
  );
}

// The standalone, shareable version of a project. On the home page the same content opens
// as a full-screen layer instead (ProjectOverlay).
function ProjectPage() {
  const { index } = Route.useLoaderData();
  return (
    <main className="min-h-screen bg-background font-sans text-foreground">
      <div className="bg-noise pointer-events-none fixed inset-0 z-0 opacity-[0.05]" />
      <ProjectDetail
        index={index}
        variant="page"
        back={(label) => (
          <Link to="/" hash="work" className={backLink}>
            {label}
          </Link>
        )}
      />
    </main>
  );
}
