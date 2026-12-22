import { useCallback, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BOOT_SEQUENCE, CONTACT, PROJECTS } from "@/components/portfolio/data";
import { ReadyContext, ScrollTrigger, bootState } from "@/components/portfolio/fx";
import { Preloader } from "@/components/portfolio/Preloader";
import { Hero } from "@/components/portfolio/Hero";
import { CompaniesMarquee } from "@/components/portfolio/Marquee";
import { Projects } from "@/components/portfolio/Projects";
import { Journey } from "@/components/portfolio/Journey";
import {
  About,
  BackToTop,
  Contact,
  Header,
  Services,
  Skills,
} from "@/components/portfolio/Sections";
import { ProjectOverlay } from "@/components/portfolio/ProjectOverlay";
import { ProjectNavContext } from "@/components/portfolio/projectNav";

const TITLE = "Peter Mirithu — Software Engineer, AI/ML Engineer & Mobile App Developer";
const DESCRIPTION =
  "Peter Mirithu is a Software Engineer, AI/ML Engineer and Mobile App Developer in Nairobi, Kenya, specialising in Python, React Native, LangChain, machine learning and cloud-deployed AI solutions.";
const SITE_URL = "https://petermirithu.github.io/";
const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Peter Mirithu Portfolio",
      description: DESCRIPTION,
      inLanguage: "en-KE",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Peter Mirithu",
      alternateName: "Peter Mirithu",
      url: SITE_URL,
      image: `${SITE_URL}peter-mirithu.jpg`,
      jobTitle: ["Software Engineer", "AI/ML Engineer", "Mobile App Developer"],
      description: DESCRIPTION,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
      sameAs: [CONTACT.linkedin, CONTACT.github],
      knowsAbout: [
        "Python",
        "JavaScript",
        "TypeScript",
        "React Native",
        "Django",
        "LangChain",
        "LangGraph",
        "Artificial intelligence development",
        "Machine learning",
        "Cloud computing",
      ],
    },
  ],
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { project?: string } => {
    const project = search["project"];
    return typeof project === "string" && project ? { project } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "Peter Mirithu Portfolio" },
      {
        property: "og:image",
        content: `${SITE_URL}peter-mirithu.jpg`,
      },
      { property: "og:image:alt", content: "Peter Mirithu" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: `${SITE_URL}peter-mirithu.jpg` },
      { name: "twitter:image:alt", content: "Peter Mirithu" },
    ],
    links: [{ rel: "canonical", href: "https://petermirithu.github.io/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { project } = Route.useSearch();
  const projectOpen = PROJECTS.some((p) => p.slug === project);
  const [loading, setLoading] = useState(() => !bootState.done);

  const handleComplete = useCallback(() => {
    bootState.done = true;
    setLoading(false);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  return (
    <ReadyContext.Provider value={!loading}>
      <ProjectNavContext.Provider value="home">
        <main className="min-h-screen bg-background font-sans text-foreground">
          {loading && <Preloader bootSequence={BOOT_SEQUENCE} onComplete={handleComplete} />}

          <div className="bg-noise pointer-events-none fixed inset-0 z-0 opacity-[0.05]" />

          <div
            inert={projectOpen}
            className={`transition-opacity duration-1000 ${loading ? "opacity-0" : "opacity-100"}`}
          >
            <Header />
            <Hero />
            <About />
            <CompaniesMarquee />
            <Projects />
            <Skills />
            <Journey />
            <Services />
            <Contact />
            <BackToTop />
          </div>

          <ProjectOverlay slug={project} />
        </main>
      </ProjectNavContext.Provider>
    </ReadyContext.Provider>
  );
}
