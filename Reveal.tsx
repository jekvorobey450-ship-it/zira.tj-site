"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export type RevealVariant = "up" | "down" | "left" | "right" | "scale" | "fade";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  distance?: number;
  amount?: "some" | "all" | number;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.78,
  variant = "up",
  distance = 32,
  amount = "some",
}: Props) {
  // Support legacy numeric stagger steps (1, 2, 3, 4) as 0.08s increments,
  // while also accepting direct fractional seconds (e.g. 0.15, 0.25).
  const resolvedDelay =
    delay >= 1 && Number.isInteger(delay) ? delay * 0.09 : delay;

  const hidden = (() => {
    switch (variant) {
      case "down":
        return { opacity: 0, y: -distance };
      case "left":
        return { opacity: 0, x: distance };
      case "right":
        return { opacity: 0, x: -distance };
      case "scale":
        return { opacity: 0, scale: 0.94, y: 18 };
      case "fade":
        return { opacity: 0 };
      case "up":
      default:
        return { opacity: 0, y: distance };
    }
  })();

  const visible = { opacity: 1, x: 0, y: 0, scale: 1 };

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, amount, margin: "0px 0px -36px 0px" }}
      transition={{ duration, delay: resolvedDelay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
