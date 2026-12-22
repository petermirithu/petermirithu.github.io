import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const ReadyContext = createContext(false);

// The boot screen plays once per visit, not again when coming back from a project page.
export const bootState = { done: false };

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function TypeReveal({ text, className = "" }: { text: string; className?: string }) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const ready = useContext(ReadyContext);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !ready) return;
    const chars = el.querySelectorAll(".type-char");
    if (prefersReducedMotion()) {
      gsap.set(chars, { opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        { opacity: 0, y: 15, filter: "blur(5px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.02,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        },
      );
    });
    return () => ctx.revert();
  }, [ready, text]);

  const words = text.split(" ");

  return (
    <span ref={containerRef} className={`inline-block ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char, i) => (
                <span key={i} className="type-char inline-block opacity-0">
                  {char}
                </span>
              ))}
            </span>
            {w < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </span>
  );
}

export function RevealUp({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ready = useContext(ReadyContext);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !ready) return;
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40, filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 1.2,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        },
      );
    });
    return () => ctx.revert();
  }, [delay, ready]);

  return (
    <div ref={containerRef} className={`opacity-0 ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeading({ title, label }: { title: string; label: string }) {
  return (
    <h2 className="mb-16 text-center text-4xl font-black uppercase tracking-tighter md:text-6xl">
      <TypeReveal text={title} />
      <span className="mt-4 block font-mono text-sm font-normal tracking-[0.5em] text-signal">
        {label}
      </span>
    </h2>
  );
}

export { gsap, ScrollTrigger };
