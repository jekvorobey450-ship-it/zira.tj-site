"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";

const RADIUS = 20;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 420);
  });

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setVisible(window.scrollY > 420);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          className="back-to-top"
          onClick={scrollToTop}
          aria-label="Наверх"
          initial={{ opacity: 0, scale: 0.72, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.72, y: 18 }}
          whileHover={{ scale: 1.07, y: -2 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            className="back-to-top-ring"
            viewBox="0 0 46 46"
            aria-hidden="true"
          >
            <circle
              cx="23"
              cy="23"
              r={RADIUS}
              className="back-to-top-track"
            />
            <motion.circle
              cx="23"
              cy="23"
              r={RADIUS}
              className="back-to-top-indicator"
              style={{
                pathLength: smoothProgress,
              }}
            />
          </svg>
          <svg
            className="back-to-top-arrow"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 18V6m-5 5 5-5 5 5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
