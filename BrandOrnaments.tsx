"use client";

import { motion } from "framer-motion";
import { EASE_EDITORIAL } from "@/components/MotionPrimitives";
import { site } from "@/lib/content";

export function ZiraBotanicalCrest({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 2.5C17.4 9.5 22.5 14.6 29.5 16C22.5 17.4 17.4 22.5 16 29.5C14.6 22.5 9.5 17.4 2.5 16C9.5 14.6 14.6 9.5 16 2.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
      <path
        d="M8.5 8.5L11.2 11.2M23.5 8.5L20.8 11.2M23.5 23.5L20.8 20.8M8.5 23.5L11.2 20.8"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export function GeometricMandala({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      aria-hidden="true"
      className={`geometric-mandala${className ? ` ${className}` : ""}`}
    >
      <circle cx="210" cy="210" r="196" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 8" />
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="0.8" />
      <circle cx="210" cy="210" r="122" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
      <circle cx="210" cy="210" r="68" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
      <rect
        x="91"
        y="91"
        width="238"
        height="238"
        rx="8"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <rect
        x="91"
        y="91"
        width="238"
        height="238"
        rx="8"
        transform="rotate(45 210 210)"
        stroke="currentColor"
        strokeWidth="0.8"
      />
      <path
        d="M210 14C226 116 304 194 406 210C304 226 226 304 210 406C194 304 116 226 14 210C116 194 194 116 210 14Z"
        stroke="currentColor"
        strokeWidth="0.85"
        opacity="0.85"
      />
    </svg>
  );
}

export function HandDrawnUnderline({
  className,
  delay = 0.55,
  immediate = false,
}: {
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`hand-underline${className ? ` ${className}` : ""}`}
    >
      <motion.path
        d="M4 13.5C78 4.2 198 2.8 316 11.8"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={immediate ? { pathLength: 1, opacity: 1 } : undefined}
        whileInView={immediate ? undefined : { pathLength: 1, opacity: 1 }}
        viewport={immediate ? undefined : { once: true, amount: "some" }}
        transition={{ duration: 0.95, delay, ease: EASE_EDITORIAL }}
      />
      <motion.path
        d="M42 16.5C122 10.5 216 10.2 284 15.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={immediate ? { pathLength: 1, opacity: 0.55 } : undefined}
        whileInView={immediate ? undefined : { pathLength: 1, opacity: 0.55 }}
        viewport={immediate ? undefined : { once: true, amount: "some" }}
        transition={{ duration: 0.8, delay: delay + 0.22, ease: EASE_EDITORIAL }}
      />
    </svg>
  );
}

export function RotatingHeroStamp({
  label,
  href = "#about",
}: {
  label: string;
  href?: string;
}) {
  return (
    <motion.a
      href={href}
      className="hero-stamp"
      aria-label={label}
      initial={{ opacity: 0, scale: 0.78, rotate: -25 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.95, delay: 0.72, ease: EASE_EDITORIAL }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
    >
      <svg
        viewBox="0 0 140 140"
        className="hero-stamp-ring"
        aria-hidden="true"
      >
        <defs>
          <path
            id="ziraStampCircle"
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.3"
        />
        <text className="hero-stamp-text">
          <textPath href="#ziraStampCircle" startOffset="0%">
            ZIRA GROUP • DUSHANBE • EST. 2021 •{" "}
          </textPath>
        </text>
      </svg>
      <span className="hero-stamp-core" aria-hidden="true">
        <ZiraBotanicalCrest size={20} className="hero-stamp-crest" />
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          className="hero-stamp-arrow"
        >
          <path
            d="M12 5v14m-5-5 5 5 5-5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </motion.a>
  );
}

export function LeafPillIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 19c2-9 9-14 15-14-1 8-6 14-15 14Zm0 0 7-7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5 14.3 9.7 21.5 12l-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3L12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SocialLinksRow({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const cls = variant === "dark" ? "footer-social" : "social-link";
  const items = [
    {
      name: "Instagram",
      href: site.instagram,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Telegram",
      href: site.telegram,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m20.5 4.8-17 6.6c-.9.35-.86 1.64.05 1.93l4.25 1.34 1.65 5.1c.26.82 1.3.98 1.8.28l2.5-3.4 4.15 3.05c.65.48 1.58.13 1.76-.66l2.42-12.95c.17-.9-.72-1.64-1.58-1.29Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path d="M8.5 14.2 17.2 8.3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: site.facebook,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l1-4h-4V7.5a.5.5 0 0 1 .5-.5H17V3Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: site.linkedin,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 10.5v6M8 7.5v.2M12 16.5v-3.4a2.2 2.2 0 0 1 4.4 0v3.4M12 10.5v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: site.youtube,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.8" y="6" width="18.4" height="12" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path d="m10.4 9.5 4.6 2.5-4.6 2.5v-5Z" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <div className={variant === "dark" ? "footer-socials" : "contact-socials"}>
      {items.map((item) => (
        <motion.a
          key={item.name}
          className={cls}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.name}
          whileHover={{ y: -3, scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
}
