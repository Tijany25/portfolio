"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./ThemeToggle";
import DeveloperWorkspace from "./DeveloperWorkspace";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  Github,
  Linkedin,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Layers3,
  Database,
  Check,
  Copy,
  Mail,
  Plus,
  Minus,
  Pause,
  Play,
} from "lucide-react";
import { projects, type Project } from "@/lib/data";

import { basePath as base, email, resume } from "@/lib/site";
import { caseStudies } from "@/lib/work";

const external = { target: "_blank", rel: "noopener noreferrer" };

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y: 0 }}
      whileInView={reduced ? {} : { y: [28, 0], opacity: [0.5, 1] }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedWords({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.span
      className="serif-word animated-heading"
      initial={false}
      whileInView={
        reduced
          ? {}
          : {
              opacity: [0.35, 1],
              filter: ["blur(7px)", "blur(0px)"],
              y: [14, 0],
            }
      }
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {text}
    </motion.span>
  );
}

export function Navigation({ archive = false }: { archive?: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="wordmark" aria-label="Mudathir Tijani home">
          m<span className="logo-dot">.</span>
          <span className="wordmark-name">MUDATHIR TIJANI</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {[
            ["Work", "projects"],
            ["Expertise", "expertise"],
            ["About", "about"],
          ].map(([label, id], i) => (
            <Link key={id} href={`${archive ? "/" : ""}#${id}`}>
              <span>0{i + 1}</span>
              {label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <a
            className="nav-contact"
            href={archive ? `${base}/#contact` : "#contact"}
          >
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            ref={button}
            className="mobile-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          {["projects", "expertise", "about", "contact"].map((id) => (
            <Link
              key={id}
              href={`${archive ? "/" : ""}#${id}`}
              onClick={() => setOpen(false)}
            >
              {id === "projects" ? "Work" : id}
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-track">
      <div className="hero-main">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" /> AVAILABLE FOR SELECT PROJECTS
          </div>
          <div
            className="hero-role"
            role="img"
            aria-label="Senior software engineer and full-stack AI developer"
          >
            <div className="role-viewport" aria-hidden="true">
              <div className="role-track">
                <span>SENIOR SOFTWARE ENGINEER</span>
                <span>FULL-STACK & AI DEVELOPER</span>
                <span>FROM ARCHITECTURE TO PRODUCTION</span>
                <span>SENIOR SOFTWARE ENGINEER</span>
              </div>
            </div>
          </div>
          <h1 aria-label="I build what’s next.">
            <span className="hero-word word-one" aria-hidden="true">
              I build
            </span>
            <br />
            <span className="hero-word word-two" aria-hidden="true">
              what’s
            </span>{" "}
            <span
              className="serif-word hero-word word-three"
              aria-hidden="true"
            >
              next<span className="accent">.</span>
            </span>
          </h1>
          <p className="hero-description">
            Thoughtful interfaces. Powerful systems.
            <br />
            AI that does real work.
          </p>
          <p className="hero-detail">
            I’m Mudathir — turning ambitious ideas into complete digital
            products, with intelligence built in.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowDown size={17} />
            </a>
            <a className="text-link" href="#contact">
              Let’s build together <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <DeveloperWorkspace />
      </div>
      </div>
      <div className="hero-bottom">
        <div className="hero-signature">
          <span className="small-cross">✳</span> FROM FIRST IDEA TO PRODUCTION.
        </div>
        <a className="scroll-link" href="#services">
          SCROLL TO EXPLORE <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}

const services = [
  {
    title: "Full-stack development",
    example: "PharmIQ",
    detail: "I took PharmIQ from design to production, building the services behind the pharmacy software with Python and Django.",
    icon: Code2,
  },
  {
    title: "AI integration",
    example: "FirstMove",
    detail: "I connected text and image generation to FirstMove so people can create content inside the app.",
    icon: BrainCircuit,
  },
  {
    title: "Digital experiences",
    example: "CapTable",
    detail: "I built dashboards in Angular that help teams at Coronation work with equity and shareholder data.",
    icon: Layers3,
  },
  {
    title: "Production systems",
    example: "COBRA",
    detail: "I worked on the APIs and validation behind employer records and pension claims in COBRA.",
    icon: Database,
  },
];

function ServiceStack() {
  return (
    <section className="section-wrap services" id="services" aria-labelledby="services-title">
      <h2 id="services-title">
        What I <span className="serif-word">build.</span>
      </h2>
      <div className="service-stack">
        {services.map(({ title, example, detail, icon: Icon }, index) => (
          <article
            className="service-sheet"
            key={title}
            style={{ "--layer": index } as React.CSSProperties}
          >
            <h3><Icon aria-hidden="true" strokeWidth={1.5} />{title}</h3>
            <div className="service-example">
              <span className="eyebrow">{example}</span>
              <p>{detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [failed, setFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const study = caseStudies.find(({ projectId }) => projectId === project.id);
  const preview = failed ? project.fallbackImage : project.image;
  const illustrative =
    project.illustrative ||
    (failed && project.fallbackImage?.startsWith("cover-"));
  return (
    <Reveal className="work-card" delay={(index % 2) * 0.07}>
      <a
        href={study ? `${base}/projects/${study.slug}/` : project.url}
        {...(study ? {} : external)}
        aria-label={study ? `Read about ${project.title}` : `Visit ${project.title} (opens in new tab)`}
      >
        <div
          className={`project-visual visual-${project.image || "abstract"}`}
          style={
            { "--project-accent": project.accentColor } as React.CSSProperties
          }
        >
          <div className="project-visual-top">
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {project.category.toUpperCase()}
            </span>
            <span className="project-launch">
              <ArrowUpRight size={20} />
            </span>
          </div>
          {preview && !fallbackFailed ? (
            <div
              className={`browser-preview ${illustrative ? "illustrative-preview" : ""}`}
            >
              <div className="browser-bar">
                <i />
                <i />
                <i />
                <span>
                  {illustrative
                    ? "PROJECT COVER"
                    : new URL(project.url).hostname}
                </span>
              </div>
              <Image
                src={`${base}/projects/${preview}.jpg`}
                alt={
                  illustrative
                    ? `Illustrative cover for ${project.title}`
                    : `${project.title} website preview`
                }
                width={1440}
                height={1000}
                onError={() =>
                  failed ? setFallbackFailed(true) : setFailed(true)
                }
              />
            </div>
          ) : (
            <div className="project-abstract">
              <div className="abstract-ring" />
              <span>{project.title}</span>
              <Code2 size={34} />
            </div>
          )}
          <span className="preview-label">
            {study ? "VIEW PROJECT" : "VIEW LIVE PROJECT"} <ArrowUpRight size={13} />
          </span>
        </div>
        <div className="project-title-line">
          <h3>{project.title}</h3>
          <ArrowUpRight size={22} />
        </div>
        <p className="project-description">{study?.summary ?? project.description}</p>
        <div className="project-tags">
          {(study?.stack ?? project.tags).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </a>
    </Reveal>
  );
}

export function WorkGrid({ archive = false }: { archive?: boolean }) {
  const [filter, setFilter] = useState("All work");
  const featuredIds = [1, 14, 3, 2, 22, 6, 23, 19, 20, 24];
  const source = archive
    ? projects
    : featuredIds.map((id) => projects.find((p) => p.id === id)!);
  const filtered = source.filter(
    (p) =>
      filter === "All work" ||
      (filter === "AI & full-stack"
        ? ["Full Stack", "Mobile / Full Stack"].includes(p.category)
        : filter === "Websites"
          ? p.category === "Web Design"
          : ["Web App", "E-Commerce", "Frontend"].includes(p.category)),
  );
  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter projects">
        {["All work", "AI & full-stack", "Websites", "Web apps"].map(
          (label) => (
            <button
              key={label}
              onClick={() => setFilter(label)}
              aria-pressed={filter === label}
              className={filter === label ? "active" : ""}
            >
              {label}
              {label === "All work" && <span>{source.length}</span>}
            </button>
          ),
        )}
        <span className="filter-count" role="status">
          {String(filtered.length).padStart(2, "0")} PROJECTS
        </span>
      </div>
      <div className="work-grid">
        {filtered.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </>
  );
}

function Work() {
  return (
    <section className="section-wrap work-section" id="projects">
      <Reveal>
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span>01 /</span> SELECTED WORK
            </p>
            <h2>
              Selected <AnimatedWords text="work." />
            </h2>
          </div>
          <p>
            A few projects I’ve worked on, from private events to pension claims.
          </p>
        </div>
      </Reveal>
      <WorkGrid />
      <div className="work-bottom">
        <span>Browse the full project archive.</span>
        <a className="button button-outline" href={`${base}/projects/`}>
          All projects <span className="button-count">{projects.length}</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}

function Expertise() {
  const [active, setActive] = useState(0);
  const steps = [
    {
      title: "Understand the problem",
      text: "Start with the people using the product. Map the workflow and find where AI can make a useful difference.",
    },
    {
      title: "Build the right system",
      text: "Connect the interface, backend, and AI capabilities around a focused use case, with clear boundaries for the model.",
    },
    {
      title: "Test, ship, improve",
      text: "Check real user scenarios, review generated output, and refine the experience as the product grows.",
    },
  ];
  return (
    <section className="expertise-section" id="expertise">
      <div className="section-wrap">
        <Reveal>
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span>02 /</span> THE INTERSECTION
              </p>
              <h2>
                Engineering meets
                <br />
                <AnimatedWords text="intelligence." />
              </h2>
            </div>
            <p>
              I work on interfaces, APIs and the AI features that connect them.
            </p>
          </div>
        </Reveal>
        <Reveal className="ai-feature">
          <div className="ai-feature-copy">
            <p className="eyebrow">PRACTICAL AI. REAL PRODUCTS.</p>
            <h3>
              Beyond the
              <br />
              <span className="serif-word">chat window.</span>
            </h3>
            <p>
              I integrate AI support into business websites and bring content,
              text, and image generation into FirstMove / Cyphagenics.
            </p>
            <div className="focus-note">
              <span className="status-dot" />
              <span>
                EXPLORING NEXT
                <br />
                <strong>
                  Model training & fine-tuning for specific product needs.
                </strong>
              </span>
            </div>
          </div>
          <div
            className="system-diagram"
            role="img"
            aria-label="AI workflow: user request flows through the application to support, text, or image generation and then to a useful response"
          >
            <div className="diagram-top">
              <span>ANATOMY OF AN AI FEATURE</span>
              <span className="accent">↗</span>
            </div>
            <div className="diagram-node">
              <span className="node-dot" /> User request <span>INPUT</span>
            </div>
            <div className="diagram-line" />
            <div className="diagram-node diagram-core">
              <BrainCircuit size={23} /> Application + AI <span>PROCESS</span>
            </div>
            <div className="diagram-branches">
              <span>Support</span>
              <span>Text</span>
              <span>Images</span>
            </div>
            <div className="diagram-line" />
            <div className="diagram-node">
              <Check size={17} /> Useful response <span>OUTPUT</span>
            </div>
            <p>THE MODEL IS ONE PART. THE EXPERIENCE IS THE PRODUCT.</p>
          </div>
        </Reveal>
        <div className="process">
          <div>
            <p className="eyebrow">HOW I WORK</p>
            <h3>
              From “what if”
              <br />
              to <span className="serif-word">what’s next.</span>
            </h3>
          </div>
          <div className="process-steps">
            {steps.map((step, i) => (
              <div
                className={`process-step ${active === i ? "expanded" : ""}`}
                key={step.title}
              >
                <button
                  onClick={() => setActive(active === i ? -1 : i)}
                  aria-expanded={active === i}
                  aria-controls={`process-${i}`}
                >
                  <span>0{i + 1}</span>
                  {step.title}
                  {active === i ? <Minus size={18} /> : <Plus size={18} />}
                </button>
                <div id={`process-${i}`} hidden={active !== i}>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap about-section" id="about">
      <Reveal className="about-grid">
        <div className="about-visual">
          <div className="about-monogram">
            mt<span>.</span>
          </div>
          <div className="about-visual-footer">
            <span>
              CURIOUS BY NATURE.
              <br />
              ENGINEER BY CHOICE.
            </span>
            <span>↗</span>
          </div>
          <div className="about-orbit" />
        </div>
        <div className="about-copy">
          <p className="eyebrow">
            <span>03 /</span> ABOUT ME
          </p>
          <h2>
            Hi, I’m <AnimatedWords text="Mudathir." />
          </h2>
          <p className="about-lead">
            I build software for the web and mobile.
          </p>
          <p>
            At FirstMove, I work on what happens when people join a private event. At LifeStore, I worked on the software pharmacies use to run their stores.
          </p>
          <p>
            I like working on both sides of the screen. Sometimes that means getting a mobile interaction right. Other times it means tracing a payment through an API.
          </p>
          <div className="about-links">
            <a className="button button-outline" href={resume} {...external}>
              View my résumé <ArrowUpRight size={16} />
            </a>
            <a
              className="social-link"
              href="https://github.com/Tijany25"
              {...external}
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              className="social-link"
              href="https://www.linkedin.com/in/mudathirtijani"
              {...external}
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </Reveal>
      <div className="stack-strip">
        <span>TOOLS OF THE TRADE</span>
        <div>
          {[
            "React",
            "Next.js",
            "TypeScript",
            "Node.js",
            "Python / Django",
            "Go",
            "PHP / Laravel",
            "PostgreSQL",
            "React Native",
          ].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setNotice("Email address copied.");
      timer.current = setTimeout(() => {
        setCopied(false);
        setNotice("");
      }, 3000);
    } catch {
      setNotice(`Copy this address: ${email}`);
    }
  }
  return (
    <section id="contact" className="contact-section">
      <div className="section-wrap">
        <Reveal>
          <div className="contact-top">
            <p className="eyebrow">
              <span>04 /</span> CONTACT
            </p>
            <div className="availability">
              <span className="status-dot" /> OPEN TO COLLABORATION
            </div>
          </div>
          <h2>
            Have something
            <br />
            in <AnimatedWords text="mind?" />
            <a
              href={`mailto:${email}`}
              className="contact-arrow"
              aria-label="Email Mudathir"
            >
              <ArrowUpRight strokeWidth={1} />
            </a>
          </h2>
          <div className="contact-bottom">
            <p>
              Tell me what you’re building and where you need a hand.
            </p>
            <div className="contact-email">
              <a href={`mailto:${email}`}>{email}</a>
              <button onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span className="copy-status" role="status">
                {notice}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="section-wrap footer">
      <Link href="/" className="wordmark">
        m<span className="logo-dot">.</span>
      </Link>
      <span>© {new Date().getFullYear()} MUDATHIR TIJANI</span>
      <div>
        <a href="https://github.com/Tijany25" {...external}>
          GitHub <ArrowUpRight size={13} />
        </a>
        <a href="https://www.linkedin.com/in/mudathirtijani" {...external}>
          LinkedIn <ArrowUpRight size={13} />
        </a>
        <a href={`mailto:${email}`}>
          Email <Mail size={13} />
        </a>
      </div>
      <a href="#top" className="back-top">
        BACK TO TOP ↑
      </a>
    </footer>
  );
}

function usePortfolioMotion(paused: boolean) {
  useEffect(() => {
    if (paused) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hero = document.querySelector<HTMLElement>(".hero-main")!;
    const gallery = document.querySelector<HTMLElement>(".work-section .work-grid")!;
    const header = document.querySelector<HTMLElement>(".site-header")!;
    let cards: HTMLElement[] = [];
    let frame = 0;
    let columns = 1;
    let cardTop = 0;
    let tallest = 0;

    function update() {
      frame = 0;
      const track = hero.parentElement!;
      const distance = track.offsetHeight - hero.offsetHeight;
      const offset = hero.getBoundingClientRect().top - track.getBoundingClientRect().top;
      const progress = distance ? Math.min(1, Math.max(0, offset / distance)) : 0;
      hero.style.setProperty("--travel", String(progress));

      const bounds = cards.map(card => card.getBoundingClientRect());
      cards.forEach((card, index) => {
        const next = bounds[index + columns];
        const overlap = next ? 1 - (next.top - cardTop) / tallest : 0;
        card.style.setProperty("--cover", String(Math.min(1, Math.max(0, overlap))));
      });
    }

    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(update);
    }

    function measure() {
      if (preference.matches) return;
      cards = Array.from(gallery.querySelectorAll<HTMLElement>(".work-card"));
      columns = getComputedStyle(gallery).gridTemplateColumns.split(" ").length;
      const top = header.offsetHeight + 8;
      const pin = (height: number) => Math.min(top, window.innerHeight - height - 16);
      hero.style.setProperty("--pin", pin(hero.offsetHeight) + "px");
      tallest = Math.max(...cards.map(card => card.offsetHeight));
      cardTop = pin(tallest);
      gallery.style.setProperty("--pin", cardTop + "px");
      schedule();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(hero);
    observer.observe(gallery);
    const changes = new MutationObserver(measure);
    changes.observe(gallery, { childList: true });
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    preference.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      changes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      preference.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, [paused]);
}

export default function Portfolio() {
  const [paused, setPaused] = useState(false);
  usePortfolioMotion(paused);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className={paused ? "motion-paused" : ""}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <motion.div className="scroll-progress" style={{ scaleX }} />
        <Navigation />
        <main id="main">
          <Hero />
          <ServiceStack />
          <Work />
          <Expertise />
          <About />
          <Contact />
        </main>
        <Footer />
        <button
          className="motion-toggle"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused ? "Resume ambient animation" : "Pause ambient animation"
          }
          aria-pressed={paused}
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
          <span>MOTION {paused ? "OFF" : "ON"}</span>
        </button>
      </div>
    </MotionConfig>
  );
}
