import { useEffect, useRef, useState } from "react";
import { gsap } from "./fx";

export function Preloader({
  onComplete,
  bootSequence,
}: {
  onComplete: () => void;
  bootSequence: string[];
}) {
  const [lines, setLines] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    gsap.to(overlayRef.current, {
      clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
      duration: 0.5,
      ease: "power4.inOut",
      onComplete: () => onCompleteRef.current(),
    });
  };

  useEffect(() => {
    let delay = 0;
    const timers: number[] = [];
    document.body.style.overflow = "hidden";

    bootSequence.forEach((line) => {
      delay += Math.random() * 65 + 45;
      timers.push(
        window.setTimeout(() => {
          setLines((prev) => [...prev, line]);
          const box = containerRef.current;
          if (box) box.scrollTop = box.scrollHeight;
        }, delay),
      );
    });

    timers.push(window.setTimeout(finish, delay + 250));

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bootSequence]);

  return (
    <div
      ref={overlayRef}
      onClick={finish}
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      className="fixed inset-0 z-[9999] flex cursor-pointer flex-col overflow-hidden bg-background p-8 font-mono text-sm md:p-16 md:text-base"
    >
      <div
        ref={containerRef}
        className="no-scrollbar flex-1 space-y-2 overflow-y-auto"
        aria-live="polite"
      >
        {lines.map((line, i) => (
          <div key={i} className="flex">
            <span className="mr-4 text-foreground/30">{`>0${i + 1}`}</span>
            <span className="text-foreground">{line}</span>
          </div>
        ))}
        <div className="mt-4 animate-pulse text-signal">_</div>
      </div>

      <div className="absolute bottom-8 right-8 text-right">
        <p className="text-4xl font-black uppercase tracking-tighter text-foreground opacity-20 md:text-6xl">
          MIRITHU
        </p>
        <p className="text-xs text-foreground/40">PORTFOLIO v2.0 // CLICK TO SKIP</p>
      </div>

      <div className="bg-noise pointer-events-none absolute inset-0 opacity-20" />
      <div className="scanlines pointer-events-none absolute inset-0" />
    </div>
  );
}
