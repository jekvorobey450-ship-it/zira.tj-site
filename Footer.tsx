"use client";

import Link from "next/link";
import { navItems, projects, site, ui, type Locale } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { SocialLinksRow } from "@/components/BrandOrnaments";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer has-grain">
      <div className="footer-top-glow" aria-hidden="true" />
      <div className="container-shell footer-container">
        <div className="footer-grid">
          <Reveal className="footer-brand-col" delay={0}>
            <Link href="/" className="footer-brand-mark" aria-label="ZIRA home">
              ZIRA<span>.</span>
            </Link>
            <p className="footer-about">{ui.projectsLead[locale]}</p>
            <SocialLinksRow variant="dark" />
          </Reveal>

          <Reveal className="footer-col" delay={0.08}>
            <p className="footer-col-title">{locale === "ru" ? "Компания" : "Company"}</p>
            <ul className="footer-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a className="footer-link" href={item.href}>
                    {item.label[locale]}
                  </a>
                </li>
              ))}
              <li>
                <Link className="footer-link footer-link-partners" href="/#partners">
                  {ui.partnersTitle[locale]}
                </Link>
              </li>
            </ul>
          </Reveal>

          <Reveal className="footer-col" delay={0.16}>
            <p className="footer-col-title">{ui.ourProjects[locale]}</p>
            <ul className="footer-links">
              {projects.map((project) => (
                <li key={project.slug}>
                  <Link className="footer-link" href={`/projects/${project.slug}`}>
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="footer-col" delay={0.24}>
            <p className="footer-col-title">{ui.contacts[locale]}</p>
            <div className="footer-contact-item">
              <span className="footer-contact-label">{ui.address[locale]}</span>
              <span className="footer-contact-value">{site.address[locale]}</span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">{ui.phoneLabel[locale]}</span>
              <span className="footer-contact-value">
                <a href={`tel:${site.phoneRaw}`}>{site.phone}</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <span className="footer-contact-label">Email</span>
              <span className="footer-contact-value">
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal className="footer-bottom" variant="fade" delay={0.12}>
          <p className="footer-copy">
            © {year} ZIRA Group. {ui.rights[locale]}
          </p>
          <div className="footer-bottom-links">
            <span className="footer-bottom-link">Dushanbe, Tajikistan</span>
            <a className="footer-bottom-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        ZIRA
      </div>
    </footer>
  );
}
