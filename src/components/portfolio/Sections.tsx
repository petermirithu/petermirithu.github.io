import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ABOUT_TEXT,
  BIO,
  CONTACT,
  PHOTO,
  PHOTO_CLOSE,
  QUOTE,
  SERVICES,
  SKILLS,
  STATS,
} from "./data";
import { RevealUp, SectionHeading, TypeReveal, prefersReducedMotion } from "./fx";
import { CardIcon } from "./icons";

const NAV = [
  { href: "#about", label: "ABOUT" },
  { href: "#experience", label: "COMPANIES" },
  { href: "#work", label: "PROJECTS" },
  { href: "#skills", label: "SKILLS" },
  { href: "#journey", label: "JOURNEY" },
  { href: "#services", label: "SERVICES" },
  { href: "#contact", label: "CONTACT" },
];

function useScrolledPast(offset: number) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const update = () => setPast(window.scrollY > offset);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [offset]);
  return past;
}

function useActiveSection() {
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = Math.min(180, window.innerHeight * 0.3);
      let current = "";

      for (const item of NAV) {
        const section = document.querySelector<HTMLElement>(item.href);
        if (section && section.getBoundingClientRect().top <= marker) current = item.href;
      }

      setActive((previous) => (previous === current ? previous : current));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { active, setActive };
}

export function Header() {
  const scrolled = useScrolledPast(40);
  const { active, setActive } = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.documentElement.style.overflow;
    const menuButton = menuButtonRef.current;
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      menuButton?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed left-0 top-0 z-50 flex w-full items-start justify-between border-b px-5 font-mono text-xs transition-[padding,background-color,border-color] duration-500 sm:px-8 md:text-sm ${
          scrolled || menuOpen
            ? "border-border bg-background/85 py-4 backdrop-blur-md"
            : "border-transparent py-6 sm:py-8"
        }`}
      >
        <a href="#top" onClick={() => setMenuOpen(false)}>
          <p>PROTOCOL</p>
          <p>PETER_MIRITHU</p>
        </a>
        <nav aria-label="Sections" className="hidden gap-6 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              onClick={() => setActive(item.href)}
              className={`relative py-1 transition-colors hover:text-signal ${
                active === item.href ? "text-signal" : ""
              }`}
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-300 ${
                  active === item.href ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>
        <div className="flex items-start gap-4">
          <div className="hidden text-right lg:block">
            <p>NAIROBI // KENYA</p>
            <p className="animate-pulse text-signal">OPEN TO WORK...</p>
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="flex h-10 items-center gap-2 border border-border bg-background/70 px-3 transition-colors hover:border-primary hover:text-signal lg:hidden"
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-1.5">
              <span className="h-px w-full bg-current" />
              <span className="ml-auto h-px w-3 bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
            <span>MENU</span>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] transition-visibility bg-background/70 backdrop-blur-sm duration-300 lg:hidden ${
          menuOpen ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      >
        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className={`ml-auto flex h-full w-[min(88vw,24rem)] flex-col border-l border-border bg-background p-6 font-mono transition-transform duration-300 sm:p-8 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between border-b border-border pb-6">
            <div>
              <p className="text-xs tracking-[0.4em] text-signal">NAVIGATION</p>
              <p className="mt-2 text-sm">PETER MIRITHU</p>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center border border-border text-lg transition-colors hover:border-primary hover:text-signal"
            >
              ×
            </button>
          </div>

          <nav aria-label="Mobile sections" className="flex-1 py-8">
            <ol className="divide-y divide-border">
              {NAV.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={active === item.href ? "location" : undefined}
                    onClick={() => {
                      setActive(item.href);
                      setMenuOpen(false);
                    }}
                    className={`flex items-center justify-between py-4 text-sm tracking-widest transition-colors hover:text-signal ${
                      active === item.href ? "text-signal" : "text-foreground"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-foreground/40">
                      {active === item.href ? "ACTIVE" : String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="border-t border-border pt-6 text-xs tracking-widest text-foreground/50">
            <p>NAIROBI // KENYA</p>
            <p className="mt-2 animate-pulse text-signal">OPEN TO WORK...</p>
          </div>
        </aside>
      </div>
    </>
  );
}

export function BackToTop() {
  const visible = useScrolledPast(600);
  return (
    <button
      type="button"
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() =>
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
      }
      className={`group fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center border border-border bg-background/80 font-mono text-lg text-foreground backdrop-blur-md transition-all duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground md:bottom-8 md:right-8 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <span
        aria-hidden="true"
        className="transition-transform duration-500 group-hover:-translate-y-0.5"
      >
        ↑
      </span>
    </button>
  );
}

function FxCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`group relative cursor-default overflow-hidden border border-border p-8 transition-colors duration-500 hover:bg-foreground/[0.02] md:p-12 ${className}`}
    >
      <div className="absolute left-0 top-0 h-px w-full translate-x-[-100%] bg-linear-to-r from-transparent via-primary to-transparent opacity-0 transition-all duration-1000 ease-in-out group-hover:translate-x-[100%] group-hover:opacity-100" />
      <div className="absolute bottom-0 left-0 top-0 w-px translate-y-[-100%] bg-linear-to-b from-transparent via-primary to-transparent opacity-0 transition-all delay-100 duration-1000 ease-in-out group-hover:translate-y-[100%] group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="relative z-10 px-8 py-24">
      <div className="mx-auto flex min-h-[50vh] max-w-5xl flex-col items-center justify-center space-y-8 text-center">
        <RevealUp delay={0}>
          <div className="mx-auto h-1 w-16 bg-primary" />
        </RevealUp>
        <h2 className="font-mono text-2xl font-medium uppercase leading-tight tracking-tight text-foreground/90 md:text-5xl">
          <TypeReveal text={ABOUT_TEXT} />
        </h2>
      </div>

      <div className="mx-auto mt-24 grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-20">
        <RevealUp>
          <div className="group relative mx-auto max-w-xs">
            <div className="relative aspect-[2/3] overflow-hidden border border-border">
              <img
                src={PHOTO}
                alt="Peter Mirithu"
                loading="lazy"
                className="h-full w-full object-cover grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0"
              />
            </div>
            <span className="absolute -left-2 -top-2 h-6 w-6 border-l border-t border-primary" />
            <span className="absolute -bottom-2 -right-2 h-6 w-6 border-b border-r border-primary" />
            <p className="mt-4 font-mono text-xs text-foreground/50">
              SUBJECT ID: 001 // PETER MIRITHU
            </p>
          </div>
        </RevealUp>
        <div className="space-y-8">
          <RevealUp>
            <p className="font-mono text-xs tracking-[0.5em] text-signal">
              LET ME INTRODUCE MYSELF
            </p>
          </RevealUp>
          <RevealUp delay={0.1}>
            <p className="text-base leading-relaxed text-foreground/70 md:text-lg">{BIO}</p>
          </RevealUp>
          <dl className="grid grid-cols-3 border border-border">
            {STATS.map((stat, i) => (
              <RevealUp
                key={stat.label}
                delay={0.15 * i}
                className={`p-4 md:p-6 ${i > 0 ? "border-l border-border" : ""}`}
              >
                <dd className="text-4xl font-black tracking-tighter md:text-6xl">{stat.value}</dd>
                <dt className="mt-2 font-mono text-[10px] uppercase tracking-widest text-foreground/50 md:text-xs">
                  {stat.label}
                </dt>
              </RevealUp>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative z-10 px-8 py-24">
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading title="SYSTEM CAPABILITIES" label="SKILLS" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {SKILLS.map((group, i) => (
            <FxCard key={group.title}>
              <CardIcon name={group.icon} index={i} />
              <h3 className="mb-6 text-2xl font-black uppercase text-foreground transition-colors duration-500 group-hover:text-signal md:text-4xl">
                <TypeReveal text={group.title} />
              </h3>
              <RevealUp delay={0.2}>
                <ul className="flex flex-wrap gap-2 font-mono text-xs md:text-sm">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-border px-3 py-1.5 text-foreground/50 transition-colors duration-500 group-hover:text-foreground/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </RevealUp>
              <div className="mt-12 font-mono text-xs text-foreground/20 transition-colors duration-500 group-hover:text-signal/50">
                <RevealUp delay={0.4}>MODULE LOADED [0{i + 1}]</RevealUp>
              </div>
            </FxCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section
      id="services"
      className="relative z-10 flex min-h-screen flex-col justify-center bg-surface-raised px-8 py-24"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeading title="WHAT I CAN BUILD FOR YOU" label="SERVICES" />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <FxCard key={service.title}>
              <CardIcon name={service.icon} index={i} />
              <h3 className="mb-6 text-2xl font-black uppercase text-foreground transition-colors duration-500 group-hover:text-signal md:text-3xl">
                <TypeReveal text={service.title} />
              </h3>
              <RevealUp delay={0.2}>
                <p className="font-mono text-sm text-foreground/50 transition-colors duration-500 group-hover:text-foreground/80">
                  {service.description}
                </p>
              </RevealUp>
              <div className="mt-12 font-mono text-xs text-foreground/20 transition-colors duration-500 group-hover:text-signal/50">
                <RevealUp delay={0.4}>DIRECT ACCESS [0{i + 1}]</RevealUp>
              </div>
            </FxCard>
          ))}
        </div>

        <figure className="mx-auto mt-32 max-w-4xl text-center">
          <RevealUp>
            <div className="mx-auto mb-8 h-1 w-16 bg-primary" />
          </RevealUp>
          <blockquote className="font-mono text-lg uppercase leading-snug text-foreground/80 md:text-2xl">
            <TypeReveal text={QUOTE.text} />
          </blockquote>
          <figcaption className="mt-6 font-mono text-xs tracking-widest text-signal">
            — {QUOTE.author}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Contact() {
  const link =
    "border border-background/30 px-6 py-3 transition-colors duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground";
  return (
    <footer
      id="contact"
      className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-paper px-6 py-24 text-background selection:bg-background selection:text-paper"
    >
      <div className="text-center">
        <img
          src={PHOTO_CLOSE}
          alt="Peter Mirithu"
          loading="lazy"
          width={318}
          height={350}
          className="mx-auto mb-8 h-28 w-28 rounded-full border-2 border-primary object-cover object-top"
        />
        <p className="mb-6 font-mono text-xs tracking-[0.5em] text-primary">
          OPEN CHANNEL // {CONTACT.location.toUpperCase()}
        </p>
        <h2 className="mb-6 text-5xl font-black uppercase leading-none tracking-tighter md:text-9xl">
          <TypeReveal text="LET'S BUILD" />
        </h2>
        <p className="mx-auto max-w-xl font-mono text-sm">
          <TypeReveal text="Whether you have a project idea, want to collaborate, or just want to connect, my inbox is always open." />
        </p>
        <a
          href={`mailto:${CONTACT.email}`}
          className="mt-10 inline-block break-all border-b-2 border-primary pb-1 text-xl font-black tracking-tight transition-colors duration-500 hover:text-primary md:text-4xl"
        >
          {CONTACT.email}
        </a>
        <div className="mt-10 flex flex-wrap justify-center gap-4 font-mono text-xs uppercase tracking-widest">
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className={link}>
            LinkedIn ↗
          </a>
          <a href={CONTACT.github} target="_blank" rel="noreferrer" className={link}>
            GitHub ↗
          </a>
          <a href={CONTACT.cv} target="_blank" rel="noreferrer" className={link}>
            Download CV ↗
          </a>
        </div>
        <div className="mt-20 font-mono text-xs text-background/60">
          <p className="font-bold text-background">END OF TRANSMISSION</p>
          <p className="mt-1">© PETER MIRITHU // BUILT WITH PASSION FROM NAIROBI</p>
        </div>
      </div>
    </footer>
  );
}
