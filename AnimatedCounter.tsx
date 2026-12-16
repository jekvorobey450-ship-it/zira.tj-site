"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type Props = {
  value: number | string;
  duration?: number;
  delay?: number;
  className?: string;
};

export function AnimatedCounter({
  value,
  duration = 1.65,
  delay = 0.25,
  className,
}: Props) {
  const numeric = typeof value === "number" ? value : Number.parseInt(value, 10);
  const isValidNumber = Number.isFinite(numeric);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(isValidNumber ? numeric : 0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isValidNumber || !isInView || hasAnimated.current || prefersReduced) {
      return;
    }
    hasAnimated.current = true;

    const startValue = numeric >= 1900 ? numeric - 21 : 0;
    let controls: ReturnType<typeof animate> | undefined;

    const rafId = window.requestAnimationFrame(() => {
      setDisplay(startValue);
      controls = animate(startValue, numeric, {
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
        onUpdate: (latest) => {
          setDisplay(Math.round(latest));
        },
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      controls?.stop();
    };
  }, [delay, duration, isInView, isValidNumber, numeric, prefersReduced]);

  if (!isValidNumber) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`.trim()}>
      {display}
    </span>
  );
}
