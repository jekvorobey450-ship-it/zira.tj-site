"use client";

import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { partners, ui, type Locale, type Partner } from "@/lib/content";
import {
  EASE_EDITORIAL,
  RevealLine,
} from "@/components/MotionPrimitives";
import {
  GeometricMandala,
  HandDrawnUnderline,
  LeafPillIcon,
  SparkleIcon,
} from "@/components/BrandOrnaments";
import { Reveal } from "@/components/Reveal";

const ROW_ONE = partners.slice(0, 6);
const ROW_TWO = partners.slice(6);

function handlePartnerSpotlight(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  e.currentTarget.style.setProperty("--mx", `${x.toFixed(1)}%`);
  e.currentTarget.style.setProperty("--my", `${y.toFixed(1)}%`);
}

function PartnerTile({
  partner,
  locale,
  index,
  decorative = false,
  compact = false,
}: {
  partner: Partner;
  locale: Locale;
  index?: number;
  decorative?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`partner-tile${compact ? " partner-tile-grid" : ""}`}
      onMouseMove={handlePartnerSpotlight}
    >
      <span className="partner-tile-spark" aria-hidden="true">
        <SparkleIcon size={11} />
      </span>
      {typeof index === "number" && (
        <span className="partner-tile-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <div className="partner-tile-media">
        <img
          src={partner.logo}
          alt={decorative ? "" : partner.name}
          className={`partner-tile-logo partner-tile-logo--${partner.size ?? "normal"}`}
          loading="lazy"
        />
      </div>
      <div className="partner-tile-meta">
        <span className="partner-tile-name">{partner.name}</span>
        <span className="partner-tile-role">{partner.role[locale]}</span>
      </div>
    </div>
  );
}

export function PartnersShowcase({ locale }: { locale: Locale }) {
  const [view, setView] = useState<"stream" | "grid">("stream");

  return (
    <section
      className="partners-showcase"
      id="partners"
      aria-labelledby="partners-heading"
    >
      <div className="partners-glow partners-glow-1" aria-hidden="true" />
      <div className="partners-glow partners-glow-2" aria-hidden="true" />
      <GeometricMandala className="partners-mandala partners-mandala-left" />
      <GeometricMandala className="partners-mandala partners-mandala-right" />

      <div className="container-shell partners-header-shell">
        <div className="partners-header">
          <div className="partners-eyebrow-wrap">
            <motion.span
              className="partners-eyebrow-line partners-eyebrow-line-left"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            />
            <motion.span
              className="partners-eyebrow-pill"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
            >
              <span className="live-dot-emerald" aria-hidden="true" />
              <span>{ui.partnersTitle[locale]}</span>
              <span className="partners-eyebrow-sep" aria-hidden="true">•</span>
              <span className="partners-eyebrow-count">{partners.length}</span>
            </motion.span>
            <motion.span
              className="partners-eyebrow-line partners-eyebrow-line-right"
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            />
          </div>

          <h2 id="partners-heading" className="partners-heading">
            {locale === "ru" ? (
              <>
                <RevealLine delay={0.06}>
                  <span className="partners-heading-grad">Партнёры, с которыми</span>
                </RevealLine>
                <RevealLine delay={0.16} className="reveal-line-loose">
                  <span className="hero-italic-wrap">
                    <span className="partners-heading-accent">мы растём</span>
                    <HandDrawnUnderline
                      className="hand-underline-emerald"
                      delay={0.45}
                    />
                  </span>
                </RevealLine>
              </>
            ) : (
              <>
                <RevealLine delay={0.06}>
                  <span className="partners-heading-grad">Trusted partners</span>
                </RevealLine>
                <RevealLine delay={0.16} className="reveal-line-loose">
                  <span className="hero-italic-wrap">
                    <span className="partners-heading-accent">we grow with</span>
                    <HandDrawnUnderline
                      className="hand-underline-emerald"
                      delay={0.45}
                    />
                  </span>
                </RevealLine>
              </>
            )}
          </h2>

          <Reveal delay={0.22}>
            <p className="partners-lead">{ui.partnersLead[locale]}</p>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="partners-controls">
              <div
                className="partners-toggle"
                role="tablist"
                aria-label={ui.partnersTitle[locale]}
              >
                {(
                  [
                    { key: "stream", label: ui.partnersViewStream[locale] },
                    { key: "grid", label: ui.partnersViewGrid[locale] },
                  ] as const
                ).map((tab) => {
                  const active = view === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`partners-toggle-btn${active ? " is-active" : ""}`}
                      onClick={() => setView(tab.key)}
                    >
                      {active && (
                        <motion.span
                          layoutId="partners-view-pill"
                          className="partners-toggle-pill"
                          transition={{ type: "spring", stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="partners-toggle-text">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "stream" ? (
          <motion.div
            key="partners-stream"
            className="partners-streams"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
          >
            {/* Row 1 — gliding left */}
            <div className="marquee-viewport partners-stream-row">
              <div className="marquee-track partners-stream-track partners-stream-track--left">
                {[0, 1].map((copy) => (
                  <div
                    key={`r1-${copy}`}
                    className="marquee-group partners-stream-group"
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {[0, 1].map((rep) =>
                      ROW_ONE.map((partner) => (
                        <PartnerTile
                          key={`r1-${copy}-${rep}-${partner.id}`}
                          partner={partner}
                          locale={locale}
                          decorative={copy === 1 || rep === 1}
                        />
                      ))
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 — gliding right */}
            <div className="marquee-viewport partners-stream-row">
              <div className="marquee-track partners-stream-track partners-stream-track--right">
                {[0, 1].map((copy) => (
                  <div
                    key={`r2-${copy}`}
                    className="marquee-group partners-stream-group"
                    aria-hidden={copy === 1 ? true : undefined}
                  >
                    {[0, 1].map((rep) =>
                      ROW_TWO.map((partner) => (
                        <PartnerTile
                          key={`r2-${copy}-${rep}-${partner.id}`}
                          partner={partner}
                          locale={locale}
                          decorative={copy === 1 || rep === 1}
                        />
                      ))
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="partners-grid"
            className="container-shell"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
          >
            <div className="partners-full-grid">
              {partners.map((partner, idx) => (
                <motion.div
                  key={partner.id}
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.46,
                    delay: idx * 0.04,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  <PartnerTile
                    partner={partner}
                    locale={locale}
                    index={idx}
                    compact
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container-shell partners-footer-shell">
        <Reveal delay={0.18}>
          <div className="partners-names-ribbon" aria-hidden="true">
            {partners.map((p, i) => (
              <span key={p.id} className="partners-ribbon-word">
                {p.name}
                {i < partners.length - 1 && (
                  <span className="partners-ribbon-dot">·</span>
                )}
              </span>
            ))}
          </div>
          <div className="partners-cta-row">
            <motion.a
              href="#contacts"
              className="btn-emerald"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <LeafPillIcon />
              <span>{ui.becomePartner[locale]}</span>
              <svg
                className="btn-arrow"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 12h14m-6-5 5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
