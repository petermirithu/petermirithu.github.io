import { useEffect, useRef, useState } from "react";
import { HeroCanvas } from "./HeroCanvas";
import { RevealUp, TypeReveal, gsap, prefersReducedMotion } from "./fx";
import { CONTACT, ROLES } from "./data";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [cuts, setCuts] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg || prefersReducedMotion()) return;
    const toX = gsap.quickTo(bg, "x", { duration: 0.8, ease: "power3.out" });
    const toY = gsap.quickTo(bg, "y", { duration: 0.8, ease: "power3.out" });
    const onMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      toX(((e.clientX - r.left) / r.width - 0.5) * -80);
      toY(((e.clientY - r.top) / r.height - 0.5) * -50);
    };
    section.addEventListener("pointermove", onMove);
    return () => section.removeEventListener("pointermove", onMove);
  }, []);

  const handleSlash = () => {
    setCuts((c) => c + 1);
    const title = titleRef.current;
    if (!title) return;
    gsap.fromTo(
      title,
      { skewX: gsap.utils.random(-14, 14), x: gsap.utils.random(-18, 18) },
      { skewX: 0, x: 0, duration: 0.6, ease: "elastic.out(1, 0.4)", overwrite: true },
    );
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex h-screen cursor-crosshair items-center justify-center overflow-hidden select-none"
    >
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-10"
        aria-hidden="true"
      >
        <span className="text-[30vw] font-bold leading-none tracking-tighter text-primary blur-sm">
          BUILD
        </span>
      </div>

      <HeroCanvas onSlash={handleSlash} />

      <div className="z-10 flex flex-col items-center space-y-6 px-6 text-center">
        <TypeReveal
          text="Scroll to Initialize"
          className="block font-mono text-sm uppercase tracking-[0.5em] text-signal"
        />
        <RevealUp
          delay={0.2}
          className="text-6xl font-black uppercase tracking-tighter md:text-9xl"
        >
          <h1 ref={titleRef} className="leading-none">
            PETER <br /> <span className="stroke-text">MIRITHU</span>
          </h1>
        </RevealUp>
        <RevealUp delay={0.5}>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 font-mono text-xs uppercase tracking-widest text-foreground/70 md:text-sm">
            {ROLES.map((role, i) => (
              <span key={role} className="flex items-center gap-4">
                {i > 0 && <span className="text-signal">//</span>}
                {role}
              </span>
            ))}
          </p>
        </RevealUp>
        <RevealUp
          delay={0.7}
          className="flex flex-wrap justify-center gap-4 pt-4 font-mono text-xs uppercase tracking-widest"
        >
          <a
            href={CONTACT.cv}
            target="_blank"
            rel="noreferrer"
            className="border border-foreground/30 px-6 py-3 transition-colors duration-500 hover:border-primary hover:bg-primary"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="border border-primary bg-primary px-6 py-3 text-primary-foreground transition-colors duration-500 hover:bg-transparent hover:text-signal"
          >
            Let's Talk
          </a>
        </RevealUp>
      </div>

      <div className="pointer-events-none absolute bottom-10 left-8 font-mono text-xs text-foreground/50">
        <p>MOVE TO DISTURB // CLICK TO SLICE</p>
        <p className="text-signal">CUTS: {String(cuts).padStart(3, "0")}</p>
      </div>
      <div className="pointer-events-none absolute bottom-10 right-8 hidden font-mono text-xs text-foreground/50 sm:block">
        SYSTEM ID: 000
      </div>
    </section>
  );
}
