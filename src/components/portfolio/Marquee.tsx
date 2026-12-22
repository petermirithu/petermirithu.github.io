import { useState } from "react";
import { COMPANIES } from "./data";
import { SectionHeading } from "./fx";

export function CompaniesMarquee() {
  const [paused, setPaused] = useState(false);
  const loop = [...COMPANIES, ...COMPANIES];

  return (
    <section id="experience" className="relative z-10 overflow-hidden py-24">
      <div className="px-8">
        <SectionHeading title="COMPANIES" label="WORKED WITH" />
      </div>

      <div className="group relative border-y border-border py-8">
        <div
          className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {loop.map((company, i) => (
            <div
              key={i}
              aria-hidden={i >= COMPANIES.length}
              className="flex shrink-0 items-center gap-8 pr-8 md:gap-12 md:pr-12"
            >
              <div className="group/item cursor-default">
                <p
                  className={`whitespace-nowrap text-3xl font-black uppercase leading-none tracking-tighter transition-colors duration-500 md:text-5xl xl:text-6xl ${
                    i % 2 === 0 ? "text-foreground group-hover/item:text-signal" : "stroke-text"
                  }`}
                >
                  {company.name}
                </p>
                <p className="mt-3 flex gap-3 whitespace-nowrap font-mono text-[11px] uppercase tracking-widest text-foreground/60 md:text-xs">
                  <span className="text-signal">[{company.period}]</span>
                  <span>{company.role}</span>
                </p>
              </div>
              <span
                className="text-3xl font-black text-primary md:text-5xl xl:text-6xl"
                aria-hidden="true"
              >
                /
              </span>
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-background to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-background to-transparent md:w-40" />
      </div>

      <div className="mt-6 flex justify-end px-8">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="font-mono text-xs uppercase tracking-widest text-foreground/50 transition-colors hover:text-signal"
        >
          [ {paused ? "RESUME FEED" : "PAUSE FEED"} ]
        </button>
      </div>
    </section>
  );
}
