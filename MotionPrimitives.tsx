"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export const EASE_EDITORIAL: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

type RevealLineProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  immediate?: boolean;
};

export function RevealLine({
  children,
  delay = 0,
  duration = 0.85,
  className,
  immediate = false,
}: RevealLineProps) {
  const maskClass = `reveal-line-mask${className ? ` ${className}` : ""}`;

  if (immediate) {
    return (
      <span className={maskClass}>
        <motion.span
          className="reveal-line-inner"
          initial={{ y: "108%", opacity: 0.001 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration, delay, ease: EASE_EDITORIAL }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={maskClass}>
      <motion.span
        className="reveal-line-inner"
        initial={{ y: "108%", opacity: 0.001 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some", margin: "0px 0px -30px 0px" }}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </span>
  );
}

type SectionLabelProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function SectionLabel({
  children,
  className,
  delay = 0,
}: SectionLabelProps) {
  return (
    <p
      className={`section-label section-label-animated${
        className ? ` ${className}` : ""
      }`}
    >
      <motion.span
        className="section-label-line"
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      />
      <motion.span
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: delay + 0.1, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.span>
    </p>
  );
}

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: "lazy" | "eager";
  offset?: number;
  children?: ReactNode;
};

export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  loading = "lazy",
  offset = 36,
  children,
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-offset, offset]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced ? [1, 1, 1] : [1.14, 1.09, 1.12]
  );

  return (
    <motion.div
      ref={containerRef}
      className={className}
      initial={
        prefersReduced
          ? { opacity: 0 }
          : { opacity: 0.25, clipPath: "inset(10% 0% 0% 0% round 28px)" }
      }
      whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        className={imgClassName}
        style={{ y, scale }}
      />
      {children}
    </motion.div>
  );
}

type ParallaxFloatProps = {
  children: ReactNode;
  className?: string;
  distance?: number;
  delay?: number;
};

export function ParallaxFloat({
  children,
  className,
  distance = 22,
  delay = 0.25,
}: ParallaxFloatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [distance, -distance]
  );

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
