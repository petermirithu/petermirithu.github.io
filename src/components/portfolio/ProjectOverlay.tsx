import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { PROJECTS } from "./data";
import { gsap, prefersReducedMotion } from "./fx";
import { ProjectDetail, backLink } from "./ProjectDetail";
import { ProjectNavContext, overlayState } from "./projectNav";

const HIDDEN_BELOW = "inset(100% 0% 0% 0%)";
const HIDDEN_ABOVE = "inset(0% 0% 100% 0%)";
const SHOWN = "inset(0% 0% 0% 0%)";

// Full-screen project layer over the home page. It opens and closes with a wipe and never
// moves the page underneath, so closing lands exactly where the visitor was.
export function ProjectOverlay({ slug }: { slug: string | undefined }) {
  const navigate = useNavigate();
  const router = useRouter();
  const valid = slug !== undefined && PROJECTS.some((p) => p.slug === slug) ? slug : undefined;
  const [current, setCurrent] = useState(valid);
  const shown = valid ?? current;
  const isOpen = valid !== undefined;
  const mounted = shown !== undefined;

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const skipIntro = useRef(isOpen);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (valid) setCurrent(valid);
  }, [valid]);

  const close = useCallback(() => {
    if (overlayState.pushed) {
      overlayState.pushed = false;
      router.history.back();
    } else {
      void navigate({ to: "/", search: {}, replace: true, resetScroll: false });
    }
  }, [navigate, router]);

  useLayoutEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (isOpen) {
      if (skipIntro.current) {
        skipIntro.current = false;
        return;
      }
      if (prefersReducedMotion()) {
        gsap.set(el, { clearProps: "clipPath" });
        return;
      }
      const tween = gsap.fromTo(
        el,
        { clipPath: HIDDEN_BELOW },
        { clipPath: SHOWN, duration: 0.8, ease: "power4.inOut", clearProps: "clipPath" },
      );
      return () => {
        tween.kill();
      };
    }
    overlayState.pushed = false;
    if (prefersReducedMotion()) {
      setCurrent(undefined);
      return;
    }
    const tween = gsap.to(el, {
      clipPath: HIDDEN_ABOVE,
      duration: 0.6,
      ease: "power4.inOut",
      onComplete: () => setCurrent(undefined),
    });
    return () => {
      tween.kill();
    };
  }, [isOpen, mounted]);

  // Each project starts at its top, with its content easing in.
  useLayoutEffect(() => {
    const scroller = scrollRef.current;
    if (!scroller || !shown) return;
    scroller.scrollTop = 0;
    const article = scroller.querySelector("[data-project-article]");
    if (!article || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      article,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.25,
        ease: "power3.out",
        clearProps: "opacity,transform",
      },
    );
    return () => {
      tween.kill();
    };
  }, [shown]);

  // The page behind stays put while the layer is up.
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [mounted]);

  useEffect(() => {
    if (!isOpen) return;
    returnFocus.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panelRef.current?.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus({ preventScroll: true });
    };
  }, [isOpen, close]);

  if (!shown) return null;
  const index = PROJECTS.findIndex((p) => p.slug === shown);
  const project = PROJECTS[index];
  if (!project) return null;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} project details`}
      className="fixed inset-0 z-[70] bg-background font-sans text-foreground"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div ref={scrollRef} className="relative h-full overflow-y-auto overscroll-contain">
        <ProjectNavContext.Provider value="overlay">
          <ProjectDetail
            index={index}
            variant="overlay"
            back={(label) => (
              <button type="button" data-close onClick={close} className={backLink}>
                {label}
              </button>
            )}
          />
        </ProjectNavContext.Provider>
      </div>
    </div>
  );
}
