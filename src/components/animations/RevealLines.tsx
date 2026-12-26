"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type RefObject } from "react";
import type { TitleLine } from "@/content/types";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealLinesProps = {
  lines: readonly TitleLine[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  /** Couleur des fragments `accent` (italique Playfair). Ex. "text-beige" sur fond sombre, "text-beige-deep" sur fond clair. */
  accentClassName?: string;
  id?: string;
  /** Délai initial (secondes). */
  delay?: number;
  /** Décalage entre chaque ligne (secondes). */
  stagger?: number;
  /** Anime dès le montage (hero) au lieu d'attendre l'entrée dans le viewport. */
  animateOnMount?: boolean;
};

/**
 * Révélation de titre ligne par ligne : chaque ligne est masquée puis remonte
 * depuis son propre cadre (effet de rideau typographique).
 *
 * L'observation se fait sur le titre complet (non masqué) : les lignes
 * translatées sous `overflow-hidden` ne sont pas visibles pour
 * IntersectionObserver tant qu'elles n'ont pas commencé à remonter.
 */
export function RevealLines({
  lines,
  as = "h2",
  className,
  accentClassName = "text-beige",
  id,
  delay = 0,
  stagger = 0.09,
  animateOnMount = false,
}: RevealLinesProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref as RefObject<Element | null>, {
    once: true,
    amount: 0.3,
    margin: "0px 0px -6% 0px",
  });

  const play = animateOnMount || inView;
  const Tag = as;

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      id={id}
      className={cn(className)}
    >
      {lines.map((line, lineIndex) => (
        <span
          key={lineIndex}
          className="block overflow-hidden pb-[0.14em] -mb-[0.14em] pr-[0.06em] -mr-[0.06em]"
        >
          <motion.span
            data-reveal
            className="block will-change-transform"
            initial={reduce ? false : { y: "118%", rotate: 1.5 }}
            animate={play || reduce ? { y: "0%", rotate: 0 } : undefined}
            transition={{
              duration: 1.05,
              delay: play ? delay + lineIndex * stagger : 0,
              ease: EASE,
            }}
          >
            {line.map((segment, segmentIndex) =>
              segment.accent ? (
                <em
                  key={segmentIndex}
                  className={cn("font-display font-normal italic", accentClassName)}
                >
                  {segment.text}
                </em>
              ) : (
                <span key={segmentIndex}>{segment.text}</span>
              ),
            )}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
