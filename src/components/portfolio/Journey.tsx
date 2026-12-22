import { useContext, useEffect, useRef } from "react";
import { JOURNEY } from "./data";
import { ReadyContext, ScrollTrigger, SectionHeading, gsap, prefersReducedMotion } from "./fx";

export function Journey() {
  const rootRef = useRef<HTMLDivElement>(null);
  const ready = useContext(ReadyContext);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !ready || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 60%", end: "bottom 60%", scrub: 0.3 },
        },
      );
      gsap.utils.toArray<HTMLElement>(".journey-entry").forEach((entry, i) => {
        const dir = i % 2 === 0 ? -1 : 1;
        gsap.from(entry.querySelectorAll(".journey-card"), {
          x: 70 * dir,
          opacity: 0,
          filter: "blur(10px)",
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: entry, start: "top 82%" },
        });
        gsap.from(entry.querySelectorAll(".journey-year"), {
          x: -70 * dir,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: entry, start: "top 82%" },
        });
        gsap.from(entry.querySelectorAll(".journey-node-core"), {
          scale: 0,
          duration: 0.5,
          ease: "back.out(3)",
          scrollTrigger: {
            trigger: entry,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section id="journey" className="relative z-10 px-6 py-24 md:px-8">
      <SectionHeading title="THE JOURNEY SO FAR" label="NAIROBI → PARIS → BEYOND" />

      <div ref={rootRef} className="relative mx-auto max-w-6xl">
        <div
          className="absolute bottom-0 left-3 top-0 w-px bg-border md:left-1/2"
          aria-hidden="true"
        >
          <div className="journey-progress h-full w-full origin-top bg-primary shadow-[0_0_18px_var(--primary)]" />
        </div>

        <ol className="space-y-16 md:space-y-28">
          {JOURNEY.map((item, i) => {
            const left = i % 2 === 0;
            return (
              <li
                key={item.title}
                className="journey-entry relative grid gap-6 pl-12 md:grid-cols-2 md:gap-24 md:pl-0"
              >
                <span
                  className="absolute left-3 top-8 z-10 flex h-5 w-5 -translate-x-1/2 rotate-45 items-center justify-center border border-foreground/40 bg-background md:left-1/2"
                  aria-hidden="true"
                >
                  <span className="journey-node-core block h-2.5 w-2.5 bg-primary shadow-[0_0_14px_var(--primary)]" />
                </span>

                <div
                  className={`journey-year select-none ${left ? "md:order-2 md:text-left" : "md:order-1 md:text-right"}`}
                >
                  <p className="stroke-text-dim text-6xl font-black leading-none tracking-tighter md:text-[9rem]">
                    {item.year}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-signal">
                    {item.period}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-widest text-foreground/40">
                    {item.place}
                  </p>
                </div>

                <article
                  className={`journey-card group relative overflow-hidden border border-border p-6 transition-colors duration-500 hover:bg-foreground/[0.02] md:p-10 ${
                    left ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <span className="absolute left-0 top-0 h-px w-full translate-x-[-100%] bg-linear-to-r from-transparent via-primary to-transparent opacity-0 transition-all duration-1000 ease-in-out group-hover:translate-x-[100%] group-hover:opacity-100" />
                  <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-primary" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-primary" />

                  <p className="font-mono text-xs tracking-[0.3em] text-signal">
                    [{String(JOURNEY.length - i).padStart(2, "0")}] {item.kind}
                  </p>
                  <h3 className="mt-4 text-2xl font-black uppercase leading-tight tracking-tighter transition-colors duration-500 group-hover:text-signal md:text-3xl">
                    {item.title}
                  </h3>
                  {item.orgHref ? (
                    <a
                      href={item.orgHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-block font-mono text-xs uppercase tracking-widest text-foreground/60 transition-colors hover:text-signal"
                    >
                      {item.org} ↗
                    </a>
                  ) : (
                    <p className="mt-2 font-mono text-xs uppercase tracking-widest text-foreground/60">
                      {item.org}
                    </p>
                  )}
                  <p className="mt-5 leading-relaxed text-foreground/70">{item.text}</p>

                  <ul className="mt-5 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-widest">
                    {item.tags.map((tag) => (
                      <li key={tag} className="border border-border px-2.5 py-1 text-foreground/50">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {item.achievements.length > 0 && (
                    <details className="mt-6 group/d" onToggle={() => ScrollTrigger.refresh()}>
                      <summary className="cursor-pointer list-none font-mono text-xs uppercase tracking-widest text-foreground/60 transition-colors hover:text-signal [&::-webkit-details-marker]:hidden">
                        <span className="group-open/d:hidden">+ VIEW ACHIEVEMENTS</span>
                        <span className="hidden group-open/d:inline">− HIDE ACHIEVEMENTS</span>
                      </summary>
                      <ul className="mt-4 space-y-3 border-l border-primary pl-4 text-sm leading-relaxed text-foreground/70">
                        {item.achievements.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </details>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
