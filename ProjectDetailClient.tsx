"use client";

import { useRef, useState } from "react";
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
import { Reveal } from "@/components/Reveal";
import {
  EASE_EDITORIAL,
  RevealLine,
  SectionLabel,
} from "@/components/MotionPrimitives";
import {
  HandDrawnUnderline,
  ZiraBotanicalCrest,
} from "@/components/BrandOrnaments";
import { projects, ui, type Locale, type Project } from "@/lib/content";

const MotionLink = motion.create(Link);

function ArrowLeft() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 12H5m6-5-5 5 5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      width={18}
      height={18}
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

function CheckIcon({ delay = 0 }: { delay?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <motion.path
        d="m5 12 4.5 4.5L19 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.42, delay, ease: EASE_EDITORIAL }}
      />
    </svg>
  );
}

export function ProjectDetailClient({ project }: { project: Project }) {
  const [locale, setLocale] = useState<Locale>("ru");
  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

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
    prefersReduced ? [1, 1] : [1.02, 1.12]
  );
  const heroContentY = useTransform(
    heroScroll,
    [0, 1],
    prefersReduced ? [0, 0] : [0, 38]
  );

  return (
    <>
      <Header locale={locale} onLocaleChange={setLocale} />
      <main>
        <section className="project-hero has-grain" ref={heroRef}>
          <div className="project-hero-bg" aria-hidden="true">
            <motion.div
              className="hero-bg-parallax"
              style={{ y: heroBgY, scale: heroBgScale }}
            >
              <img src={project.heroImage} alt="" className="hero-bg-img" />
            </motion.div>
            <div className="hero-glow hero-glow-1" />
            <div className="hero-glow hero-glow-2" />
            <div className="project-hero-overlay" />
          </div>
          <motion.div
            className="project-hero-content"
            style={{ y: heroContentY }}
          >
            <MotionLink
              href="/#projects"
              className="back-link"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            >
              <ArrowLeft />
              {ui.backHome[locale]}
            </MotionLink>
            <p className="project-hero-category project-hero-category-animated">
              <motion.span
                className="hero-eyebrow-line"
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
              />
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: EASE_EDITORIAL }}
              >
                {project.category[locale]}
              </motion.span>
            </p>
            <h1 className="project-hero-title">
              <RevealLine immediate delay={0.18} duration={0.9} className="reveal-line-loose">
                <span className="hero-italic-wrap">
                  {project.name}
                  <HandDrawnUnderline
                    immediate
                    delay={0.55}
                    className="hand-underline-gold"
                  />
                </span>
              </RevealLine>
            </h1>
            <AnimatePresence mode="wait">
              <motion.p
                key={`proj-lead-${locale}`}
                className="project-hero-lead"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.16 } }}
                transition={{ duration: 0.72, delay: 0.34, ease: EASE_EDITORIAL }}
              >
                {project.description[locale]}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </section>

        <section className="project-body">
          <div className="container-shell">
            <div className="project-body-grid">
              <div className="project-details">
                {project.details.map((detail, index) => (
                  <Reveal
                    key={detail.title.en}
                    className="project-detail-block"
                    delay={index * 0.1}
                  >
                    <h2 className="project-detail-title">{detail.title[locale]}</h2>
                    <p className="project-detail-text">{detail.text[locale]}</p>
                  </Reveal>
                ))}
              </div>

              <div className="project-aside">
                <Reveal className="project-aside-card" variant="left" delay={0.1}>
                  <p className="project-aside-title">{ui.highlights[locale]}</p>
                  <ul className="project-highlights">
                    {project.highlights[locale].map((item, idx) => (
                      <motion.li
                        className="project-highlight"
                        key={item}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{
                          duration: 0.45,
                          delay: 0.12 + idx * 0.07,
                          ease: EASE_EDITORIAL,
                        }}
                      >
                        <span className="project-highlight-icon">
                          <CheckIcon delay={0.18 + idx * 0.07} />
                        </span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </Reveal>

                {project.contacts && project.contacts.length > 0 && (
                  <Reveal className="project-aside-card" variant="left" delay={0.18}>
                    <p className="project-aside-title">{ui.contacts[locale]}</p>
                    <div className="project-contact-list">
                      {project.contacts.map((contact) => (
                        <div className="project-contact-item" key={`${contact.label.en}-${contact.value}`}>
                          <span className="project-contact-label">{contact.label[locale]}</span>
                          <span className="project-contact-value">
                            {contact.href ? (
                              <a href={contact.href}>{contact.value}</a>
                            ) : (
                              contact.value
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                )}

                <Reveal
                  className="project-aside-card project-cta-card"
                  variant="scale"
                  delay={0.24}
                >
                  <span className="about-badge-crest" aria-hidden="true">
                    <ZiraBotanicalCrest size={20} />
                  </span>
                  <p className="project-aside-title">ZIRA Group</p>
                  <p className="project-cta-text">
                    {locale === "ru"
                      ? "Готовы обсудить сотрудничество?"
                      : "Ready to discuss a collaboration?"}
                  </p>
                  <motion.a
                    className="btn-light"
                    href="/#contacts"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {ui.contactUs[locale]}
                    <ArrowRight className="btn-arrow" />
                  </motion.a>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="more-projects">
          <div className="container-shell">
            <div className="more-projects-header">
              <div>
                <SectionLabel>{ui.ourProjects[locale]}</SectionLabel>
                <h2 className="section-title" style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}>
                  <RevealLine delay={0.08}>{ui.moreProjects[locale]}</RevealLine>
                </h2>
              </div>
              <Reveal delay={0.16}>
                <Link href="/#projects" className="btn-outline">
                  {ui.allProjects[locale]}
                </Link>
              </Reveal>
            </div>
            <div className="more-projects-grid">
              {more.map((item, idx) => (
                <MotionLink
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="more-project-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.68,
                    delay: idx * 0.1,
                    ease: EASE_EDITORIAL,
                  }}
                  whileHover={{
                    y: -6,
                    transition: { duration: 0.28, ease: EASE_EDITORIAL },
                  }}
                >
                  <div className="more-project-media media-sheen">
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </div>
                  <div className="more-project-body">
                    <div className="more-project-top">
                      <h3 className="more-project-name">{item.name}</h3>
                      <span className="card-arrow-circle" aria-hidden="true">
                        <ArrowRight />
                      </span>
                    </div>
                    <p className="more-project-desc">{item.short[locale]}</p>
                  </div>
                </MotionLink>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
