"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { CursorGlow } from "@/components/CursorGlow";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ ease: [0.22, 1, 0.36, 1] }}
    >
      <CursorGlow />
      <ScrollProgress />
      {children}
      <BackToTop />
    </MotionConfig>
  );
}
