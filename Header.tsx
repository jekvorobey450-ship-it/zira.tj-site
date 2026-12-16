"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems, site, ui, type Locale } from "@/lib/content";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";

type Props = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  solid?: boolean;
};

const SECTION_IDS = ["about", "values", "projects", "news", "contacts"];

export function Header({ locale, onLocaleChange, solid = false }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 280) {
        setActiveHref("");
        return;
      }

      const probe = y + window.innerHeight * 0.35;
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (probe >= top) {
          current = `/#${id}`;
        }
      }
      setActiveHref(current);
    };

    const rafId = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 980) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const handleNav = () => setOpen(false);

  const isSolid = solid || scrolled;

  const headerClass = [
    "site-header",
    isSolid ? "scrolled" : "",
    open ? "menu-open-header" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <motion.header
      className={headerClass}
      initial={{ y: -22, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
    >
      <div className="container-shell header-inner">
        <Link href="/" className="brand" aria-label="ZIRA home" onClick={handleNav}>
          <span className="brand-mark">
            ZIRA<span className="brand-accent">.</span>
          </span>
          <span className="brand-tag">Group</span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label[locale]}
                {isActive && (
                  <motion.span
                    layoutId="header-nav-underline"
                    className="nav-link-indicator"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={`tel:${site.phoneRaw}`}>
            {site.phone}
          </a>
          <div className="lang-switch" aria-label="Language switcher">
            {(["ru", "en"] as const).map((code) => {
              const active = locale === code;
              return (
                <button
                  key={code}
                  type="button"
                  className={`lang-btn ${active ? "active" : ""}`}
                  onClick={() => onLocaleChange(code)}
                  aria-pressed={active}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-pill-desktop"
                      className="lang-pill-bg"
                      transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    />
                  )}
                  <span className="lang-btn-text">{code.toUpperCase()}</span>
                </button>
              );
            })}
          </div>
          <motion.a
            className="header-cta"
            href="/#contacts"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
          >
            {ui.contactUs[locale]}
          </motion.a>
        </div>

        <button
          type="button"
          className={`mobile-toggle ${open ? "open" : ""}`}
          aria-label={open ? ui.close[locale] : ui.navMenu[locale]}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            className="mobile-menu-panel"
            id="mobile-menu"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
          >
            <nav className="mobile-nav" aria-label="Mobile">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={handleNav}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.04 + idx * 0.04,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  {item.label[locale]}
                </motion.a>
              ))}
            </nav>
            <motion.div
              className="mobile-menu-footer"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.22, ease: EASE_EDITORIAL }}
            >
              <a className="mobile-phone" href={`tel:${site.phoneRaw}`}>
                {site.phone}
              </a>
              <div className="mobile-lang-row">
                <span className="mobile-lang-label">
                  {locale === "ru" ? "Язык" : "Language"}
                </span>
                <div className="lang-switch">
                  {(["ru", "en"] as const).map((code) => {
                    const active = locale === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        className={`lang-btn ${active ? "active" : ""}`}
                        onClick={() => onLocaleChange(code)}
                        aria-pressed={active}
                      >
                        {active && (
                          <motion.span
                            layoutId="lang-pill-mobile"
                            className="lang-pill-bg"
                            transition={{ type: "spring", stiffness: 460, damping: 34 }}
                          />
                        )}
                        <span className="lang-btn-text">{code.toUpperCase()}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <Link
                className="btn-primary"
                href="/#contacts"
                onClick={handleNav}
                style={{ justifyContent: "center" }}
              >
                {ui.contactUs[locale]}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
