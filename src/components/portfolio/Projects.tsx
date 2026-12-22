import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { PROJECTS } from "./data";
import { SectionHeading } from "./fx";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  const [emblaRef, api] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  const [progress, setProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
      setCanPrev(api.canScrollPrev());
      setCanNext(api.canScrollNext());
    };
    api.on("scroll", update);
    api.on("select", update);
    api.on("reInit", update);
    update();
    return () => {
      api.off("scroll", update);
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  const navBtn =
    "border border-border px-5 py-3 font-mono text-xs uppercase tracking-widest text-foreground/70 transition-colors duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="work" className="relative z-10 scroll-mt-20 py-24">
      <div className="px-8">
        <SectionHeading title="PROJECTS I'VE BUILT" label="DRAG // CLICK TO OPEN" />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-8">
        <div
          ref={emblaRef}
          className="cursor-grab overflow-hidden active:cursor-grabbing"
          role="region"
          aria-roledescription="carousel"
          aria-label="Projects"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") api?.scrollPrev();
            if (e.key === "ArrowRight") api?.scrollNext();
          }}
        >
          <div className="-ml-6 flex">
            {PROJECTS.map((project, i) => (
              <div
                key={project.slug}
                className="min-w-0 shrink-0 grow-0 basis-[88%] pl-6 sm:basis-1/2 lg:basis-1/3"
              >
                <ProjectCard project={project} index={i} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
          <div className="h-px w-full bg-border" aria-hidden="true">
            <div
              className="h-px origin-left bg-primary"
              style={{ transform: `scaleX(${0.12 + progress * 0.88})` }}
            />
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <p className="hidden font-mono text-sm text-foreground/50 sm:block">
              <span className="text-signal">{String(PROJECTS.length).padStart(2, "0")}</span>{" "}
              PROJECTS
            </p>
            <button
              type="button"
              className={navBtn}
              onClick={() => api?.scrollPrev()}
              disabled={!canPrev}
              aria-label="Previous projects"
            >
              ← PREV
            </button>
            <button
              type="button"
              className={navBtn}
              onClick={() => api?.scrollNext()}
              disabled={!canNext}
              aria-label="Next projects"
            >
              NEXT →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
