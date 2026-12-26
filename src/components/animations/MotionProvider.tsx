"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Respecte globalement la préférence système « réduire les animations » :
 * Motion désactive alors les translations et mises à l'échelle, en conservant
 * de simples fondus d'opacité.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
