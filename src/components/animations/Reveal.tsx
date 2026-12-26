"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealTag = "div" | "section" | "article" | "figure" | "li" | "span" | "p" | "figcaption";

const TAGS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  figure: motion.figure,
  li: motion.li,
  span: motion.span,
  p: motion.p,
  figcaption: motion.figcaption,
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: RevealTag;
  /** Délai avant le déclenchement (secondes). */
  delay?: number;
  /** Distance verticale initiale en pixels. */
  y?: number;
  duration?: number;
  /** Pourcentage de l'élément visible avant déclenchement. */
  amount?: number;
};

/**
 * Entrée en scène douce au scroll : fondu + légère translation verticale.
 * Déclenchée une seule fois, sans effet si l'utilisateur préfère réduire les animations.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  y = 26,
  duration = 0.9,
  amount = 0.2,
}: RevealProps) {
  const Tag = TAGS[as];

  return (
    <Tag
      data-reveal
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount, margin: "0px 0px -6% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}
