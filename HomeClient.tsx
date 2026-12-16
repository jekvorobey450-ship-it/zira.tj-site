"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { PartnersShowcase } from "@/components/PartnersShowcase";
import {
  GeometricMandala,
  HandDrawnUnderline,
  LeafPillIcon,
  RotatingHeroStamp,
  SocialLinksRow,
  SparkleIcon,
  ZiraBotanicalCrest,
} from "@/components/BrandOrnaments";
import {
  EASE_EDITORIAL,
  ParallaxFloat,
  ParallaxImage,
  RevealLine,
  SectionLabel,
} from "@/components/MotionPrimitives";
import {
  about,
  hero,
  news,
  projectFilters,
  projects,
  site,
  stats,
  talentCollab,
  ui,
  values,
  type Locale,
  type ProjectGroup,
} from "@/lib/content";

const MotionLink = motion.create(Link);

function ArrowRight({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 12h14m-6-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6-5.1-6-10a6 6 0 1 1 12 0c0 4.9-6 10-6 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 13.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.9v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.17 12.8 19.8 19.8 0 0 1 2.11 4.14 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72c.13 1 .37 1.98.72 2.92a2 2 0 0 1-.45 2.11L8.1 10a16 16 0 0 0 5.9 5.9l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 16.9Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="m22 8-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function VisionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function MissionIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 12 19 5m0 0v4m0-4h-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ValuesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.35-9.33-9.03C1.3 8.56 3.1 5.5 6.34 4.72A5.3 5.3 0 0 1 12 6.64a5.3 5.3 0 0 1 5.66-1.92c3.24.78 5.04 3.84 3.67 7.25C19.5 16.65 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const valueIcons: Record<string, React.ReactNode> = {
  vision: <VisionIcon />,
  mission: <MissionIcon />,
  values: <ValuesIcon />,
  responsibility: <HeartIcon />,
};

function handleCardPointerMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const relX = (e.clientX - rect.left) / rect.width;
  const relY = (e.clientY - rect.top) / rect.height;
  e.currentTarget.style.setProperty("--mx", `${(relX * 100).toFixed(1)}%`);
  e.currentTarget.style.setProperty("--my", `${(relY * 100).toFixed(1)}%`);
  const tiltX = ((0.5 - relY) * 4.5).toFixed(2);
  const tiltY = ((relX - 0.5) * 4.5).toFixed(2);
  e.currentTarget.style.setProperty("--tilt-x", `${tiltX}deg`);
  e.currentTarget.style.setProperty("--tilt-y", `${tiltY}deg`);
}

function handleCardPointerLeave(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--tilt-x", "0deg");
  e.currentTarget.style.setProperty("--tilt-y", "0deg");
}

export function HomeClient() {
  const [locale, setLocale] = useState<Locale>("ru");
  const [activeFilter, setActiveFilter] = useState<ProjectGroup>("all");
  const [highlightIdx, setHighlightIdx] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setHighlightIdx((prev) => (prev + 1) % hero.highlights.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroBgY = useTransform(
    heroScroll,
    [0, 1],
    prefersReduced ? ["0%", "0%"] : ["0%", "18%"]
  );
  const heroBgScale = useTransform(
    heroScroll,
    [0, 1],
    prefersReduced ? [1, 1] : [1.02, 1.13]
  );
  const heroContentY = useTransform(
    heroScroll,
    [0, 1],
    prefersReduced ? [0, 0] : [0, 52]
  );
  const heroContentOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.2]);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.group === activeFilter);

  const currentHighlight = hero.highlights[highlightIdx];

  return (
    <>
      <Header locale={locale} onLocaleChange={setLocale} />
      <main>
        {/* HERO */}
        <section className="hero has-grain" id="top" ref={heroRef}>
          <div className="hero-bg" aria-hidden="true">
            <motion.div
              className="hero-bg-parallax"
              style={{ y: heroBgY, scale: heroBgScale }}
            >
              <img src={hero.image} alt="" className="hero-bg-img" />
            </motion.div>
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />
            <div className="hero-glow hero-glow-3" />
            <div className="hero-overlay" />
          </div>

          <motion.div
            className="hero-content"
            style={{ y: heroContentY, opacity: heroContentOpacity }}
          >
            <div className="hero-main-row">
              <div className="hero-main-col">
                <p className="hero-eyebrow hero-eyebrow-animated">
                  <motion.span
                    className="hero-eyebrow-line"
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
                  />
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.18, ease: EASE_EDITORIAL }}
                  >
                    {hero.eyebrow[locale]} <span style={{ opacity: 0.5 }}>•</span>{" "}
                    {ui.heroBadge[locale]}
                  </motion.span>
                </p>

                <AnimatePresence mode="wait">
                  <motion.h1
                    key={`hero-title-${locale}`}
                    className="hero-title"
                    exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
                  >
                    {locale === "ru" ? (
                      <>
                        <RevealLine immediate delay={0.14} duration={0.9}>
                          Создаём культуру
                        </RevealLine>
                        <RevealLine immediate delay={0.26} duration={0.9} className="reveal-line-loose">
                          <span className="hero-italic-wrap">
                            <span className="italic hero-gold-shimmer">гостеприимства</span>
                            <HandDrawnUnderline
                              immediate
                              delay={0.62}
                              className="hand-underline-gold"
                            />
                          </span>{" "}
                          и вкуса
                        </RevealLine>
                      </>
                    ) : (
                      <>
                        <RevealLine immediate delay={0.14} duration={0.9}>
                          Shaping the culture
                        </RevealLine>
                        <RevealLine immediate delay={0.26} duration={0.9} className="reveal-line-loose">
                          <span className="hero-italic-wrap">
                            <span className="italic hero-gold-shimmer">of hospitality</span>
                            <HandDrawnUnderline
                              immediate
                              delay={0.62}
                              className="hand-underline-gold"
                            />
                          </span>{" "}
                          and taste
                        </RevealLine>
                      </>
                    )}
                  </motion.h1>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`hero-lead-${locale}`}
                    className="hero-lead"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.16 } }}
                    transition={{ duration: 0.78, delay: 0.36, ease: EASE_EDITORIAL }}
                  >
                    {hero.lead[locale]}
                  </motion.p>
                </AnimatePresence>

                <motion.div
                  className="hero-actions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.48, ease: EASE_EDITORIAL }}
                >
                  <motion.a
                    className="btn-primary"
                    href="#projects"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {hero.primaryCta[locale]}
                    <ArrowRight className="btn-arrow" />
                  </motion.a>
                  <motion.a
                    className="btn-outline-light"
                    href="#contacts"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {hero.secondaryCta[locale]}
                  </motion.a>
                </motion.div>
              </div>

              <div className="hero-side-col">
                <motion.div
                  className="hero-ticker-card"
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.56, ease: EASE_EDITORIAL }}
                >
                  <div className="hero-ticker-top">
                    <span className="live-dot-gold" aria-hidden="true" />
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`hl-lbl-${highlightIdx}-${locale}`}
                        className="hero-ticker-label"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      >
                        {currentHighlight.label[locale]}
                      </motion.span>
                    </AnimatePresence>
                    <span className="hero-ticker-dots" aria-hidden="true">
                      {hero.highlights.map((h, i) => (
                        <span
                          key={h.label.en}
                          className={`hero-ticker-dot${i === highlightIdx ? " is-active" : ""}`}
                        />
                      ))}
                    </span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`hl-txt-${highlightIdx}-${locale}`}
                      className="hero-ticker-text"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.38, ease: EASE_EDITORIAL }}
                    >
                      {currentHighlight.text[locale]}
                    </motion.p>
                  </AnimatePresence>
                </motion.div>

                <RotatingHeroStamp label={ui.scroll[locale]} href="#about" />
              </div>
            </div>

            <div className="hero-bottom hero-bottom-animated">
              <motion.span
                className="hero-bottom-line"
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, delay: 0.52, ease: EASE_EDITORIAL }}
              />
              <div className="hero-stats">
                {stats.map((stat, idx) => (
                  <motion.div
                    className="hero-stat"
                    key={stat.label.en}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.56 + idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <p className="hero-stat-value">
                      <AnimatedCounter
                        value={stat.value}
                        delay={0.62 + idx * 0.08}
                        duration={1.55}
                      />
                      <span>{stat.suffix}</span>
                    </p>
                    <p className="hero-stat-label">{stat.label[locale]}</p>
                  </motion.div>
                ))}
              </div>
              <motion.a
                href="#about"
                className="hero-scroll"
                aria-label={ui.scroll[locale]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.86, ease: EASE_EDITORIAL }}
                whileHover={{ y: 3 }}
              >
                <span className="hero-scroll-line" />
                <span>{ui.scroll[locale]}</span>
              </motion.a>
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section className="about-section" id="about">
          <GeometricMandala className="about-mandala" />
          <div className="container-shell about-container">
            <div className="about-grid">
              <div className="about-media">
                <ParallaxFloat className="about-frame-offset" distance={-18} delay={0.12}>
                  <span className="about-frame-border" aria-hidden="true" />
                </ParallaxFloat>
                <ParallaxImage
                  src={about.image}
                  alt={about.imageAlt[locale]}
                  className="about-media-main"
                  offset={34}
                />
                <ParallaxFloat className="about-badge" distance={26} delay={0.28}>
                  <div className="float-soft">
                    <span className="about-badge-crest" aria-hidden="true">
                      <ZiraBotanicalCrest size={18} />
                    </span>
                    <p className="about-badge-value">
                      <AnimatedCounter value={2021} duration={1.3} delay={0.2} />
                    </p>
                    <p className="about-badge-label">{ui.since[locale]}</p>
                  </div>
                </ParallaxFloat>
              </div>
              <div className="about-content">
                <SectionLabel>{about.eyebrow[locale]}</SectionLabel>
                <h2 className="section-title">
                  {locale === "ru" ? (
                    <>
                      <RevealLine delay={0.05}>Вкус, качество и забота</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">в каждом проекте</span>
                      </RevealLine>
                    </>
                  ) : (
                    <>
                      <RevealLine delay={0.05}>Taste, quality and care</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">in every project</span>
                      </RevealLine>
                    </>
                  )}
                </h2>
                <Reveal delay={0.22}>
                  <p className="about-text">{about.text[locale]}</p>
                </Reveal>
                <Reveal delay={0.26}>
                  <div className="about-pillars">
                    {about.pillars.map((pillar) => (
                      <span className="about-pillar-chip" key={pillar.en}>
                        <LeafPillIcon />
                        <span>{pillar[locale]}</span>
                      </span>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={0.32}>
                  <div className="about-signature">
                    <div className="about-signature-mark">Z</div>
                    <div>
                      <p className="about-signature-name">ZIRA Group</p>
                      <p className="about-signature-desc">
                        {locale === "ru"
                          ? "Гостеприимство. Производство. Дистрибуция."
                          : "Hospitality. Production. Distribution."}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="values-section" id="values">
          <div className="values-aura" aria-hidden="true" />
          <div className="container-shell values-container">
            <div className="values-header">
              <div>
                <SectionLabel>{values.eyebrow[locale]}</SectionLabel>
                <h2 className="section-title">
                  {locale === "ru" ? (
                    <>
                      <RevealLine delay={0.05}>Принципы, которые</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">ведут нас вперёд</span>
                      </RevealLine>
                    </>
                  ) : (
                    <>
                      <RevealLine delay={0.05}>Principles that</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">move us forward</span>
                      </RevealLine>
                    </>
                  )}
                </h2>
              </div>
              <Reveal delay={0.18}>
                <p className="values-lead">
                  {locale === "ru"
                    ? "Мы строим бизнес, в котором качество, ответственность и инновации работают вместе — для гостей, партнёров и команды."
                    : "We build a business where quality, responsibility and innovation work together — for guests, partners and our team."}
                </p>
              </Reveal>
            </div>
            <div className="values-grid">
              {values.items.map((item, index) => {
                const featured = item.key === "mission";
                return (
                  <motion.div
                    key={item.key}
                    className={`value-card ${featured ? "featured" : ""}`}
                    initial={{ opacity: 0, y: 34 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some", margin: "0px 0px -30px 0px" }}
                    transition={{
                      duration: 0.72,
                      delay: index * 0.09,
                      ease: EASE_EDITORIAL,
                    }}
                    whileHover={{
                      y: -7,
                      transition: { duration: 0.28, ease: EASE_EDITORIAL },
                    }}
                  >
                    <span className="value-watermark" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div className="value-icon">{valueIcons[item.key]}</div>
                    <span className="value-num">0{index + 1}</span>
                    <h3 className="value-title">{item.label[locale]}</h3>
                    <p className="value-text">{item.text[locale]}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* DEEP EMERALD EDITORIAL MARQUEE */}
        <div
          className="brand-marquee-section has-grain"
          aria-label={ui.ourProjects[locale]}
        >
          <div className="marquee-viewport">
            <div className="marquee-track brand-marquee-track">
              {[0, 1].map((copy) => (
                <div
                  className="marquee-group"
                  key={`brand-group-${copy}`}
                  aria-hidden={copy === 1 ? true : undefined}
                >
                  {projects.map((project, idx) => (
                    <Link
                      key={`mq-${copy}-${project.slug}`}
                      href={`/projects/${project.slug}`}
                      className="marquee-brand-item"
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <span
                        className={`marquee-brand-name${idx % 2 === 1 ? " is-italic" : ""}`}
                      >
                        {project.name}
                      </span>
                      <span className="marquee-brand-cat">
                        {project.category[locale]}
                      </span>
                      <span className="marquee-star" aria-hidden="true">
                        <SparkleIcon size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PROJECTS */}
        <section className="projects-section" id="projects">
          <div className="container-shell">
            <div className="projects-header">
              <div className="projects-header-left">
                <SectionLabel>{ui.ourProjects[locale]}</SectionLabel>
                <h2 className="section-title">
                  {locale === "ru" ? (
                    <>
                      <RevealLine delay={0.05}>Проекты, которые</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">развивают индустрию</span>
                      </RevealLine>
                    </>
                  ) : (
                    <>
                      <RevealLine delay={0.05}>Projects that</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">grow the industry</span>
                      </RevealLine>
                    </>
                  )}
                </h2>
                <Reveal delay={0.2}>
                  <p className="projects-lead">{ui.projectsLead[locale]}</p>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.12}>
              <div
                className="project-filters"
                role="tablist"
                aria-label={ui.ourProjects[locale]}
              >
                {projectFilters.map((filter) => {
                  const active = activeFilter === filter.key;
                  const count =
                    filter.key === "all"
                      ? projects.length
                      : projects.filter((p) => p.group === filter.key).length;
                  return (
                    <button
                      key={filter.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`project-filter-btn${active ? " is-active" : ""}`}
                      onClick={() => setActiveFilter(filter.key)}
                    >
                      {active && (
                        <motion.span
                          layoutId="project-filter-pill"
                          className="project-filter-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="project-filter-text">
                        {filter.label[locale]}
                      </span>
                      <span className="project-filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeFilter}
                className={`projects-grid${
                  activeFilter === "all"
                    ? " projects-grid--bento"
                    : filteredProjects.length === 1
                    ? " projects-grid--single"
                    : " projects-grid--filtered"
                }`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              >
                {filteredProjects.map((project, index) => {
                  const globalIdx = projects.findIndex(
                    (p) => p.slug === project.slug
                  );
                  return (
                    <MotionLink
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="project-card"
                      onMouseMove={handleCardPointerMove}
                      onMouseLeave={handleCardPointerLeave}
                      initial={{ opacity: 0, y: 32, scale: 0.98 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: "some", margin: "0px 0px -24px 0px" }}
                      transition={{
                        duration: 0.65,
                        delay:
                          activeFilter === "all"
                            ? (index % 3) * 0.08
                            : index * 0.08,
                        ease: EASE_EDITORIAL,
                      }}
                      whileHover={{
                        y: -7,
                        transition: { duration: 0.3, ease: EASE_EDITORIAL },
                      }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="project-card-inner">
                        <div className="project-card-media media-sheen">
                          <img
                            src={project.image}
                            alt={project.name}
                            loading="lazy"
                          />
                          <div className="project-card-scrim" aria-hidden="true" />
                          <span className="project-card-category">
                            {project.category[locale]}
                          </span>
                          <span className="project-card-num" aria-hidden="true">
                            {String(globalIdx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="project-card-body">
                          <h3 className="project-card-name">{project.name}</h3>
                          <p className="project-card-desc">
                            {project.short[locale]}
                          </p>
                          <div className="project-card-footer">
                            <span className="project-card-link">
                              {ui.learnMore[locale]}
                            </span>
                            <span className="card-arrow-circle" aria-hidden="true">
                              <ArrowRight size={16} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </MotionLink>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* EDITORIAL MANIFESTO BAND */}
        <section className="manifesto-section" aria-label={ui.manifestoEyebrow[locale]}>
          <GeometricMandala className="manifesto-mandala" />
          <div className="container-shell manifesto-inner">
            <Reveal variant="fade">
              <div className="manifesto-crest">
                <ZiraBotanicalCrest size={28} />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="manifesto-eyebrow">{ui.manifestoEyebrow[locale]}</p>
            </Reveal>
            <Reveal delay={0.14} distance={26}>
              <blockquote className="manifesto-quote">
                <span className="manifesto-mark" aria-hidden="true">«</span>
                {locale === "ru" ? (
                  <>
                    Внедрение <span className="manifesto-accent">инноваций</span> в индустрию
                    гостеприимства и <span className="manifesto-accent-gold">питания</span>
                  </>
                ) : (
                  <>
                    Bringing <span className="manifesto-accent">innovation</span> to the
                    hospitality and <span className="manifesto-accent-gold">food</span> industry
                  </>
                )}
                <span className="manifesto-mark" aria-hidden="true">»</span>
              </blockquote>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="manifesto-caption">
                ZIRA GROUP <span>•</span> DUSHANBE <span>•</span> EST. 2021
              </p>
            </Reveal>
          </div>
        </section>

        {/* TALENT COLLAB */}
        <section className="talent-section has-grain" id="talent">
          <div className="talent-orb talent-orb-1" aria-hidden="true" />
          <div className="talent-orb talent-orb-2" aria-hidden="true" />
          <div className="container-shell talent-container">
            <div className="talent-grid">
              <div className="talent-media-wrap">
                <ParallaxFloat className="talent-frame-offset" distance={-18} delay={0.12}>
                  <span className="talent-frame-border" aria-hidden="true" />
                </ParallaxFloat>
                <ParallaxImage
                  src={talentCollab.image}
                  alt="Zira Talent Collab"
                  className="talent-media"
                  offset={32}
                >
                  <div className="talent-media-overlay" />
                </ParallaxImage>
                <ParallaxFloat className="talent-note" distance={20} delay={0.3}>
                  <div className="float-soft float-soft-slow">
                    <span className="talent-note-label">Zira Talent Collab</span>
                    <p className="talent-note-text">{talentCollab.note[locale]}</p>
                  </div>
                </ParallaxFloat>
              </div>
              <div className="talent-content">
                <SectionLabel>{talentCollab.eyebrow[locale]}</SectionLabel>
                <h2 className="talent-title">
                  {locale === "ru" ? (
                    <>
                      <RevealLine delay={0.05}>Поддерживаем</RevealLine>
                      <RevealLine delay={0.16}>таланты Таджикистана</RevealLine>
                    </>
                  ) : (
                    <>
                      <RevealLine delay={0.05}>Supporting the talents</RevealLine>
                      <RevealLine delay={0.16}>of Tajikistan</RevealLine>
                    </>
                  )}
                </h2>
                <Reveal delay={0.2}>
                  <p className="talent-lead">{talentCollab.lead[locale]}</p>
                </Reveal>
                <Reveal delay={0.26}>
                  <p className="talent-body">{talentCollab.body[locale]}</p>
                </Reveal>
                <Reveal delay={0.3}>
                  <div className="talent-specs">
                    {talentCollab.editionSpecs.map((spec) => (
                      <div className="talent-spec-card" key={spec.label.en}>
                        <span className="talent-spec-val">{spec.value}</span>
                        <span className="talent-spec-lbl">{spec.label[locale]}</span>
                      </div>
                    ))}
                  </div>
                </Reveal>
                <p className="talent-heroes-label">
                  {talentCollab.heroesLabel[locale]}
                </p>
                <div className="talent-heroes">
                  {talentCollab.heroes.map((name, idx) => (
                    <motion.span
                      className="talent-hero-pill"
                      key={name}
                      initial={{ opacity: 0, y: 14, scale: 0.92 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.48,
                        delay: 0.14 + idx * 0.04,
                        ease: EASE_EDITORIAL,
                      }}
                      whileHover={{
                        y: -3,
                        scale: 1.04,
                        transition: { duration: 0.2, ease: EASE_EDITORIAL },
                      }}
                    >
                      {name}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NEWS */}
        <section className="news-section" id="news">
          <div className="container-shell">
            <div className="news-header">
              <SectionLabel>{ui.newsEyebrow[locale]}</SectionLabel>
              <h2 className="section-title">
                {locale === "ru" ? (
                  <RevealLine delay={0.06}>
                    События и <span className="accent">инициативы</span>
                  </RevealLine>
                ) : (
                  <RevealLine delay={0.06}>
                    Events and <span className="accent">initiatives</span>
                  </RevealLine>
                )}
              </h2>
            </div>
            <div className="news-grid">
              {news.map((item, index) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <motion.a
                    key={item.id}
                    className="news-card"
                    href={item.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 34 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some", margin: "0px 0px -30px 0px" }}
                    transition={{
                      duration: 0.74,
                      delay: index * 0.12,
                      ease: EASE_EDITORIAL,
                    }}
                    whileHover={{
                      y: -7,
                      transition: { duration: 0.3, ease: EASE_EDITORIAL },
                    }}
                  >
                    <div className="news-card-media media-sheen">
                      <img src={item.image} alt={item.title[locale]} loading="lazy" />
                      <span className="news-date-pill">{item.date}</span>
                    </div>
                    <div className="news-card-body">
                      <span className="news-tag">{item.tag[locale]}</span>
                      <h3 className="news-title">{item.title[locale]}</h3>
                      <p className="news-text">{item.text[locale]}</p>
                      <div className="news-card-footer">
                        <span className="news-link">{ui.learnMore[locale]}</span>
                        <span className="card-arrow-circle" aria-hidden="true">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        {/* PARTNERS — EMERALD GREEN SHOWCASE */}
        <PartnersShowcase locale={locale} />

        {/* CONTACT */}
        <section className="contact-section" id="contacts">
          <div className="contact-aura" aria-hidden="true" />
          <div className="container-shell contact-container">
            <div className="contact-grid">
              <div className="contact-intro">
                <SectionLabel>{ui.contacts[locale]}</SectionLabel>
                <h2 className="section-title">
                  {locale === "ru" ? (
                    <>
                      <RevealLine delay={0.05}>Давайте создавать</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">лучшее вместе</span>
                      </RevealLine>
                    </>
                  ) : (
                    <>
                      <RevealLine delay={0.05}>Let&apos;s build something</RevealLine>
                      <RevealLine delay={0.16}>
                        <span className="accent">great together</span>
                      </RevealLine>
                    </>
                  )}
                </h2>
                <Reveal delay={0.2}>
                  <p className="contact-lead">{ui.contactLead[locale]}</p>
                </Reveal>

                <div className="contact-cards">
                  <Reveal delay={0.16} distance={20}>
                    <div className="contact-card">
                      <div className="contact-card-icon">
                        <PinIcon />
                      </div>
                      <div>
                        <span className="contact-card-label">{ui.address[locale]}</span>
                        <p className="contact-card-value">{site.address[locale]}</p>
                      </div>
                    </div>
                  </Reveal>
                  <Reveal delay={0.24} distance={20}>
                    <div className="contact-card">
                      <div className="contact-card-icon">
                        <PhoneIcon />
                      </div>
                      <div>
                        <span className="contact-card-label">{ui.phoneLabel[locale]}</span>
                        <p className="contact-card-value">
                          <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
                        </p>
                      </div>
                    </div>
                  </Reveal>
                  <Reveal delay={0.32} distance={20}>
                    <div className="contact-card">
                      <div className="contact-card-icon">
                        <MailIcon />
                      </div>
                      <div>
                        <span className="contact-card-label">Email</span>
                        <p className="contact-card-value">
                          <a href={`mailto:${site.email}`}>{site.email}</a>
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={0.36} distance={16}>
                  <SocialLinksRow variant="light" />
                </Reveal>
              </div>

              <Reveal variant="left" delay={0.14} distance={28}>
                <ContactForm locale={locale} />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
