import wazi from "@/assets/project-wazi.webp";
import mali from "@/assets/project-mali-mind.webp";
import maliWeb from "@/assets/project-mali-mind-webiste.webp";
import xaidi from "@/assets/project-xaidi.webp";
import neurobee from "@/assets/project-neurobee.webp";
import mis from "@/assets/project-mis.webp";
import enabled from "@/assets/project-enabled.webp";
import faith from "@/assets/project-faith.webp";
import nauli from "@/assets/project-nauli.webp";
import synetra from "@/assets/project-synetra.webp";
import waziThumb from "@/assets/project-wazi-thumb.webp";
import maliThumb from "@/assets/project-mali-mind-thumb.webp";
import maliWebThumb from "@/assets/project-mali-mind-webiste-thumb.webp";
import xaidiThumb from "@/assets/project-xaidi-thumb.webp";
import neurobeeThumb from "@/assets/project-neurobee-thumb.webp";
import misThumb from "@/assets/project-mis-thumb.webp";
import enabledThumb from "@/assets/project-enabled-thumb.webp";
import faithThumb from "@/assets/project-faith-thumb.webp";
import nauliThumb from "@/assets/project-nauli-thumb.webp";
import synetraThumb from "@/assets/project-synetra-thumb.webp";
import me from "@/assets/peter-mirithu.jpg";
import xaidiDetail from "@/assets/project-xaidi-detail.webp";
import waziDetail from "@/assets/project-wazi-detail.webp";
import maliDetail from "@/assets/project-mali-mind-detail.webp";
import maliWebDetail from "@/assets/project-mali-mind-webiste-detail.webp";
import neurobeeDetail from "@/assets/project-neurobee-detail.webp";
import misDetail from "@/assets/project-mis-detail.webp";
import enabledDetail from "@/assets/project-enabled-detail.webp";
import faithDetail from "@/assets/project-faith-detail.webp";
import nauliDetail from "@/assets/project-nauli-detail.webp";
import synetraDetail from "@/assets/project-synetra-detail.webp";
import meClose from "@/assets/peter-mirithu-close-up.jpg";

export const PHOTO = me;
export const PHOTO_CLOSE = meClose;

export const BOOT_SEQUENCE = [
  "INITIALIZING KERNEL...",
  "LOADING PROFILE: PETER_MIRITHU",
  "MEMORY CHECK: 64TB OK",
  "WAKING AI AGENTS...",
  "LINKING PROJECTS...",
  "LOCATION: NAIROBI, KENYA",
  "MODE: SOFTWARE ENGINEER",
  "ACCESS GRANTED // ENTER",
];

export const ROLES = ["Software Engineer", "AI/ML Engineer", "Mobile App Developer"];

export const ABOUT_TEXT =
  "I TURN COMPLEX PROBLEMS INTO PRACTICAL, PRODUCTION-READY SOLUTIONS. INTELLIGENT SYSTEMS. SCALABLE BY DESIGN. WHERE ENGINEERING MEETS REAL-WORLD PROBLEM SOLVING.";

export function getYearsOfExperience(now = new Date()) {
  const startYear = 2020;
  const startMonth = 9;
  const years = now.getFullYear() - startYear - (now.getMonth() < startMonth ? 1 : 0);
  return Math.max(0, years);
}

export const YEARS_OF_EXPERIENCE = getYearsOfExperience();

export const BIO = `I am a Software Engineer with over ${YEARS_OF_EXPERIENCE} years of experience specializing in building intelligent, scalable systems across AI, full-stack web, and mobile development. I focus on turning complex problems into practical, production-ready solutions using Python, JavaScript, and modern AI tools like LangChain and LLM APIs, with experience spanning backend systems, mobile applications, machine learning, and cloud platforms such as AWS, GCP, and Azure. I am driven by designing and delivering impactful products especially in healthcare, education, and productivity where engineering meets real-world problem solving.`;

export const COMPANIES = [
  { name: "VITAFLUENCE.AI", role: "Neurobee, Lakesai", period: "2024 — 2026" },
  { name: "IZOLA LTD", role: "Xaidi, iZola Therapy Platform", period: "2020 — 2024" },
  { name: "MIS FOUNDRY LTD", role: "MIS Learning Management System", period: "FREELANCE" },
  { name: "ENABLED MASHARIKI", role: "Loan and Insurance Tracker", period: "FREELANCE" },
  { name: "VALUE CHAIN FACTORY", role: "Protected by NDA", period: "2026" },
  {
    name: "UNIVERSE FREIGHT SERVICES LTD",
    role: "Automotive Diagnostics & ECU Tooling",
    period: "CONTRACT",
  },
];

export type IconKey =
  | "code"
  | "server"
  | "devices"
  | "database"
  | "brain"
  | "cloud"
  | "tools"
  | "people"
  | "mobile"
  | "web"
  | "bot"
  | "compass";

export const SKILLS: { title: string; icon: IconKey; items: string[] }[] = [
  {
    title: "LANGUAGES",
    icon: "code",
    items: ["Elixir", "Python", "JavaScript", "TypeScript", "SQL", "PHP (basic)"],
  },
  {
    title: "BACKEND",
    icon: "server",
    items: ["Phoenix", "Django", "Flask", "FastAPI", "Node.js", "REST APIs"],
  },
  {
    title: "FRONTEND & MOBILE",
    icon: "devices",
    items: [
      "React.js",
      "React Native",
      "Expo",
      "EAS Build & Deploy",
      "Next.js",
      "Angular",
      "Electron.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "DATABASES",
    icon: "database",
    items: ["PostgreSQL", "MongoDB", "MySQL", "ChromaDB", "Firebase", "Supabase"],
  },
  {
    title: "AI & MACHINE LEARNING",
    icon: "brain",
    items: [
      "LangChain",
      "LangGraph",
      "OpenAI",
      "Gemini",
      "ChromaDB",
      "Scikit-learn",
      "OpenCV",
      "Random Forest",
      "Multi-Agent Systems",
    ],
  },
  {
    title: "CLOUD & DEVOPS",
    icon: "cloud",
    items: [
      "AWS",
      "Google Cloud",
      "Vercel",
      "Azure AI Foundry",
      "CI/CD workflows",
      "Server Deployment",
      "Production Troubleshooting",
    ],
  },
  {
    title: "TOOLS & INTEGRATIONS",
    icon: "tools",
    items: [
      "Git & GitHub",
      "Stripe",
      "Mpesa API",
      "AWS Cognito",
      "Firebase Auth",
      "SendGrid",
      "Postman",
      "Figma",
    ],
  },
  {
    title: "PROFESSIONAL SKILLS",
    icon: "people",
    items: [
      "Problem Solving",
      "Team Leadership",
      "Objective-Oriented Execution",
      "Adaptive Learning",
      "Product Thinking",
      "Technical Communication",
    ],
  },
];

export interface Project {
  title: string;
  name: string;
  badge: string;
  tagline: string;
  slug: string;
  thumbnail: string;
  src: string;
  gallery: string[];
  summary: string[];
  stack: string[];
  links: { label: string; href: string }[];
}

export const PROJECTS: Project[] = [
  {
    title: "NUNGARI",
    name: "Faith Nungari Portfolio",
    badge: "Client Project",
    tagline: "A refined, image-led artist portfolio",
    slug: "faith-nungari",
    thumbnail: faithThumb,
    src: faith,
    gallery: [faithDetail],
    summary: [
      "A portfolio website designed for artist Faith Nungari, presenting her portrait and acrylic-on-canvas work through a calm, editorial layout that highlights the stories and details behind each composition.",
    ],
    stack: ["Web Design", "Responsive Design", "Vercel"],
    links: [{ label: "Visit Site", href: "https://faith-nungari-portfolio.vercel.app" }],
  },
  {
    title: "NAULI",
    name: "Nauli",
    badge: "Private Company Project // Still in Development",
    tagline: "Matatu fleet revenue management and accountability platform",
    slug: "nauli",
    thumbnail: nauliThumb,
    src: nauli,
    gallery: [nauliDetail],
    summary: [
      "Nauli is a Kenyan matatu fleet revenue management and accountability platform for SACCOs and vehicle investors. It connects to client-owned M-Pesa Till and Paybill accounts, with proper authorisation, to track vehicle collections, automate reconciliation, and improve financial transparency.",
      "The platform manages fleets and assignments, tracks daily targets and remittances, supports crew withdrawal approvals and authorised M-Pesa payouts, and gives SACCOs and investors auditable reports on collection performance and outstanding balances.",
    ],
    stack: ["Elixir", "Phoenix", "PostgreSQL", "React", "Next.js", "Firebase", "M-Pesa Daraja API"],
    links: [],
  },
  {
    title: "ENABLED",
    name: "Enabled Mashariki Loan & Insurance Tracker",
    badge: "Enabled Mashariki // Private Project",
    tagline: "Loan tracking and management platform",
    slug: "enabled-mashariki",
    thumbnail: enabledThumb,
    src: enabled,
    gallery: [enabledDetail],
    summary: [
      "I built this loan and vehicle insurance management platform for Enabled Mashariki to centralise its loan portfolio, member contributions, repayment progress, due dates, and insurance policies in one place.",
      "The platform shows which loans are on track, ahead, or behind schedule, highlights upcoming due dates and overdue balances, and monitors vehicle policy renewals and expiring cover.",
    ],
    stack: ["React", "Next.js", "MongoDB", "FastAPI", "Firebase"],
    links: [],
  },
  {
    title: "WAZI ROUTE",
    name: "Wazi Route",
    badge: "Personal Project // Still in Development",
    tagline: "Vehicle-aware intelligent route planner",
    slug: "wazi-route",
    thumbnail: waziThumb,
    src: wazi,
    gallery: [waziDetail],
    summary: [
      "A mobile-friendly web application that helps drivers choose routes based on their vehicle, driving preferences and available road-condition information, not just the shortest distance or estimated travel time.",
    ],
    stack: ["Elixir", "Phoenix", "Leaflet.js", "OpenStreetMap", "Tailwind CSS", "Render"],
    links: [
      { label: "Live App", href: "https://wazi-route.vercel.app" },
      { label: "GitHub", href: "https://github.com/petermirithu/Wazi-Route" },
    ],
  },
  {
    title: "SYNETRA",
    name: "Synetra",
    badge: "Personal Project // In Development",
    tagline: "Explainable AI-assisted gold market intelligence",
    slug: "synetra",
    thumbnail: synetraThumb,
    src: synetra,
    gallery: [synetraDetail],
    summary: [
      "Synetra is an AI-assisted market intelligence platform for XAUUSD that turns live MT5 price data into structured, explainable context: what the gold market is doing, why, and what to watch. It provides decision support rather than trade signals or automated trading.",
      "Its deterministic engines analyse market structure, sessions, liquidity, Smart Money Concepts and high-impact news. A live Market Story connects confirmed events to a weighted bullish or bearish bias, confidence score and plain-language explanation, while avoiding repainting and preserving append-only history for later analytics.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "MetaTrader 5",
      "SQLite",
      "WebSockets",
      "Next.js",
      "TanStack Query",
      "Zustand",
    ],
    links: [],
  },
  {
    title: "MALI WEB",
    name: "Mali Website",
    badge: "Personal Project",
    tagline: "Landing site for the Mali financial intelligence app",
    slug: "mali-website",
    thumbnail: maliWebThumb,
    src: maliWeb,
    gallery: [maliWebDetail],
    summary: [
      "Mali Website onboards users onto the Mali Mobile App — an AI-powered Kenyan financial intelligence platform.",
      "It tracks real-world economic events (fuel, food, forex, taxes, electricity) and translates them into plain-language insights.",
    ],
    stack: ["React", "Vercel"],
    links: [
      { label: "Visit Site", href: "https://mali-mind-website.vercel.app/" },
      { label: "GitHub", href: "https://github.com/petermirithu/Mali-Mind-Website" },
    ],
  },
  {
    title: "MALI",
    name: "Mali Mobile App",
    badge: "Personal Project",
    tagline: "AI-powered Kenyan financial intelligence app",
    slug: "mali-app",
    thumbnail: maliThumb,
    src: mali,
    gallery: [maliDetail],
    summary: [
      'Mali is an AI-powered Kenyan financial intelligence platform. It tracks real-world economic events (fuel, food, forex) and translates them into plain-language insights: "What this means for your daily cost of living and business."',
      "Connecting news, macro data, and AI reasoning in one place.",
    ],
    stack: [
      "React Native",
      "FastAPI",
      "Supabase",
      "LangChain",
      "LangGraph",
      "Expo",
      "EAS",
      "Azure",
    ],
    links: [
      { label: "Download Android APK", href: "https://mali-mind-website.vercel.app" },
      { label: "GitHub", href: "https://github.com/petermirithu?tab=repositories&q=Mali-Mind" },
    ],
  },
  {
    title: "XAIDI",
    name: "Xaidi",
    badge: "Vitafluence.ai",
    tagline: "AI health companion for neurodivergent users",
    slug: "xaidi",
    thumbnail: xaidiThumb,
    src: xaidi,
    gallery: [xaidiDetail],
    summary: [
      "Xaidi is a comprehensive AI health companion designed for the neurodivergent community. It delivers personalised daily guidance, advanced health tracking, and multi-agent AI responses — all deployed on Google Play and the Apple App Store.",
      "Built end-to-end during my internship at Vitafluence.ai and showcased at VivaTech 2024 in Paris.",
    ],
    stack: ["React Native", "Python-Django", "LangChain", "ChromaDB", "Node.js", "MongoDB", "AWS"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.vitafluence.iZolaGPT",
      },
      { label: "App Store", href: "https://apps.apple.com/ie/app/xaidi/id6475586861" },
    ],
  },
  {
    title: "NEUROBEE",
    name: "Neurobee",
    badge: "Vitafluence.ai",
    tagline: "AI-powered neurodevelopmental screening and early-detection tool",
    slug: "neurobee",
    thumbnail: neurobeeThumb,
    src: neurobee,
    gallery: [neurobeeDetail],
    summary: [
      "Neurobee is an AI-powered, gamified digital screening and early-detection tool I developed while working at Vitafluence.ai.",
      "I contributed to the mobile app, backend services, and AI-powered biomarker processing used to simplify screening for neurodevelopmental and neuropsychiatric disorders, including autism spectrum disorder in children.",
    ],
    stack: ["React Native", "Python-Django", "Scikit-learn", "OpenCV", "MongoDB", "AWS", "GCP"],
    links: [
      {
        label: "View Project Feature",
        href: "https://www.technologieland-hessen.de/mm///mm001/TLH_FuE-Meister_Vitafluence.pdf",
      },
    ],
  },
  {
    title: "MIS SCHOOL",
    name: "MIS School",
    badge: "Collaborative",
    tagline: "Learning management system",
    slug: "mis-school",
    thumbnail: misThumb,
    src: mis,
    gallery: [misDetail],
    summary: [
      "MIS School is a modern learning management system that simplifies how schools deliver lessons, manage student progress, and coordinate communication.",
      "It provides an intuitive digital environment for teachers, learners, and administrators to run day-to-day academic workflows efficiently.",
    ],
    stack: ["Next.js", "Node.js", "TypeScript", "MongoDB", "Redis", "Firebase"],
    links: [{ label: "Visit Site", href: "https://misschool.academy/" }],
  },
];

export const STATS = [
  { value: `${YEARS_OF_EXPERIENCE}+`, label: "Years of experience" },
  { value: String(PROJECTS.length), label: "Projects built" },
  { value: String(COMPANIES.length), label: "Companies worked with" },
];

export type JourneyKind = "WORK" | "EDUCATION" | "CERTIFICATION";

export interface JourneyEntry {
  year: string;
  period: string;
  place: string;
  kind: JourneyKind;
  title: string;
  org: string;
  text: string;
  tags: string[];
  achievements: string[];
  orgHref?: string;
}

export const JOURNEY: JourneyEntry[] = [
  {
    year: "2026",
    period: "Nov 2026 — Present",
    place: "Nairobi, Kenya",
    kind: "WORK",
    title: "Back to Freelancing",
    org: "Freelance Software Engineer",
    text: "Currently building scalable, end-to-end products as a freelance software engineer, including Nauli for a private company.",
    tags: ["Nauli", "Fleet management", "Fintech", "Product delivery"],
    achievements: [
      "Developing Nauli, a matatu fleet revenue management and accountability platform for a private company.",
      "Built fleet collection, investor reporting, crew withdrawal, and M-Pesa reconciliation workflows around client-owned financial accounts.",
    ],
  },
  {
    year: "2026",
    period: "Nov 2026",
    place: "Nairobi, Kenya",
    kind: "WORK",
    title: "Setting Up Automotive ECU Tooling",
    org: "Automotive Diagnostics & ECU Tuning Consultant (Contract) · Universe Freight Services Ltd",
    orgHref: "https://www.universe.co.ke",
    text: "Provided on-site technical consulting to configure Flex and Korhex ECU tooling and activate the Magic Motorsport software for the company's daily workflow.",
    tags: ["Flex", "Korhex", "Magic Motorsport", "ECU diagnostics"],
    achievements: [
      "Set up and licensed the Magic Motorsport software so it was ready for day-to-day use by the team.",
      "Configured and tested ECU read and write workflows, confirming that the team could extract ECU data and write existing tune files back to ECUs.",
      "Troubleshot software, licensing, and connectivity issues during setup, then handed over a working system.",
      "The engagement covered equipment and software setup only; I did not develop software, tune files, or modify ECU calibration data.",
    ],
  },
  {
    year: "2026",
    period: "Sep 2026 — Nov 2026",
    place: "Nairobi, Kenya",
    kind: "WORK",
    title: "Developed at Value Chain Factory",
    org: "Software Engineer",
    text: "Enhanced an agricultural operations platform, across backend, database, and frontend workflows.",
    tags: ["Access control", "Nursery operations", "Inventory", "Product UX"],
    achievements: [
      "Redesigned batch management for site assignments, phases, bed allocation, and seedbed tracking.",
      "Built extensible inventory workflows and shareable tree sponsorship certificates.",
      "Improved dashboards, onboarding, notifications, interfaces, automated tests, and reliability.",
    ],
  },
  {
    year: "2024",
    period: "Aug 2024 — May 2026",
    place: "Nairobi, Kenya",
    kind: "WORK",
    title: "The Full-Time Leap",
    org: "Software Engineer · Vitafluence.ai",
    text: "Shipped AI-powered products, machine-learning tools, and resilient cloud solutions.",
    tags: ["AI agents", "Machine learning", "Cloud reliability", "Mobile apps"],
    achievements: [
      "Developed Lakesai AI agents with Python, Django, and LangChain.",
      "Built Neurobee data tooling and trained a gaze-tracking model with OpenCV and Random Forest.",
      "Maintained service continuity during a GCP outage and deployed scalable Python and React Native apps.",
    ],
  },
  {
    year: "2025",
    period: "Apr 2025",
    place: "Nairobi, Kenya",
    kind: "CERTIFICATION",
    title: "AI Campus Certificate",
    org: "Certificate of Achievement · AI Campus",
    text: "Deepened applied AI and machine-learning knowledge for production engineering.",
    tags: ["Artificial intelligence", "Machine learning"],
    achievements: [],
  },
  {
    year: "2024",
    period: "Aug — Oct 2024",
    place: "Nairobi, Kenya",
    kind: "CERTIFICATION",
    title: "Africa to Silicon Valley",
    org: "Certificate of Recognition · A2SV",
    text: "Strengthened problem-solving skills in a program connecting African talent to global opportunities.",
    tags: ["Problem solving", "Engineering community"],
    achievements: [],
  },
  {
    year: "2024",
    period: "May — Jul 2024",
    place: "Frankfurt, Germany",
    kind: "WORK",
    title: "The Internship That Took Me to Europe",
    org: "Software Engineer Intern · Vitafluence.ai",
    text: "Built and launched AI products end-to-end, from mobile apps to production infrastructure.",
    tags: ["Xaidi launch", "AI agents", "React Native", "VivaTech 2024"],
    achievements: [
      "Built a Lakesai teaching assistant and Notion-style AI note-taking experience.",
      "Shipped Xaidi across React Native, Django, Node.js, AI models, AWS, Google Play, and TestFlight.",
      "Represented Vitafluence.ai at VivaTech in Paris, showcasing Xaidi and emotion-recognition models.",
    ],
  },
  {
    year: "2020",
    period: "May 2020 — Aug 2024",
    place: "Nairobi, Kenya",
    kind: "EDUCATION",
    title: "The Degree",
    org: "B.Sc. Applied Computer Technology · USIU-Africa",
    text: "Graduated Cum Laude, building a strong foundation in software systems and engineering.",
    tags: ["Cum Laude", "3.621 GPA", "Software engineering"],
    achievements: [],
  },
  {
    year: "2020",
    period: "Oct 2020 — Apr 2024",
    place: "Nairobi, Kenya",
    kind: "WORK",
    title: "The First Real Shift",
    org: "Software Engineer (Part-Time) · iZola LTD",
    text: "Built accessible research and therapeutic tools alongside university for four years.",
    tags: ["Neurobee", "Accessibility", "AI chatbot", "Angular"],
    achievements: [
      "Added English/Swahili support and audio capture to the Izuri research app.",
      "Built and maintained Neurobee, supporting early diagnosis of selective mutism and autism spectrum disorder.",
      "Developed therapeutic platform workflows, AI support, and an admin dashboard for sessions and revenue.",
    ],
  },
  {
    year: "2019",
    period: "Aug 2019 — Jan 2020",
    place: "Nairobi, Kenya",
    kind: "CERTIFICATION",
    title: "The Spark",
    org: "Certificate of Excellence in Web Development · Moringa School",
    text: "An intensive web-development bootcamp that launched my software engineering journey.",
    tags: ["Web development", "Certificate of Excellence"],
    achievements: [],
  },
  {
    year: "2019",
    period: "Apr — Jun 2019",
    place: "Kalungu, Zambia",
    kind: "CERTIFICATION",
    title: "The Mission",
    org: "Discipleship Mission Training · Foundation for Cross-Cultural Education",
    text: "A formative cross-cultural mission experience that shaped my values and worldview.",
    tags: ["Cross-cultural learning", "Mission training"],
    achievements: [],
  },
  {
    year: "2019",
    period: "Jan — Apr 2019",
    place: "Nairobi, Kenya",
    kind: "CERTIFICATION",
    title: "The Foundation",
    org: "Certificate of Participation in ICT Competence · Daystar University",
    text: "Built the practical ICT foundation that started my technical career.",
    tags: ["ICT fundamentals", "Technical foundation"],
    achievements: [],
  },
];

export const SERVICES: { title: string; icon: IconKey; description: string }[] = [
  {
    title: "AI/ML ENGINEERING",
    icon: "brain",
    description:
      "AI agents and multi-agent systems with LangChain and LangGraph, LLM integrations, and machine learning models turned into shipped features.",
  },
  {
    title: "MOBILE APPS",
    icon: "mobile",
    description:
      "Cross-platform apps with React Native and Expo, from architecture to App Store and Play Store release.",
  },
  {
    title: "WEB APPLICATIONS",
    icon: "web",
    description:
      "Modern web apps with React, Angular, Django, Flask and FastAPI: clean architecture, secure APIs, responsive interfaces.",
  },
  {
    title: "CHATBOTS",
    icon: "bot",
    description:
      "AI assistants that plug into your product to improve support, automate workflows and increase efficiency.",
  },
  {
    title: "CLOUD & DEVOPS",
    icon: "cloud",
    description:
      "Deployments across AWS, Google Cloud and Azure, with CI/CD and authentication flows that keep releases stable.",
  },
  {
    title: "CONSULTANCY",
    icon: "compass",
    description:
      "Technical consulting in software engineering, AI strategy and product execution, from idea to impact.",
  },
];

export const QUOTE = {
  text: "This was one of the best parts of being a coder, and an artist: the thrill of being in the middle of creating something delightful.",
  author: "Dr. Joy Buolamwini, Unmasking AI",
};

export const CONTACT = {
  email: "peter_mirithu@yahoo.com",
  linkedin: "https://www.linkedin.com/in/peter-mirithu",
  github: "https://github.com/petermirithu",
  cv: "https://drive.google.com/file/d/1ncdNGxKLCThGla9CuNCZkoODYoKx8e5a/view?usp=sharing",
  location: "Nairobi, Kenya",
};
