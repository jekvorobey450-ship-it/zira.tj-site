"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const rawOpacity = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 140, damping: 26, mass: 0.55 });
  const y = useSpring(rawY, { stiffness: 140, damping: 26, mass: 0.55 });
  const opacity = useSpring(rawOpacity, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      rawOpacity.set(1);
    };

    const onLeave = () => {
      rawOpacity.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReduced, rawOpacity, rawX, rawY]);

  if (prefersReduced) return null;

  return (
    <motion.div
      className="cursor-glow"
      style={{ x, y, opacity }}
      aria-hidden="true"
    />
  );
}
