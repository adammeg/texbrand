"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Transition de page très discrète : fondu d'entrée au changement de route.
 * Uniquement de l'opacité (aucune transformation) pour ne jamais perturber
 * les éléments `position: sticky` ni le défilement.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.33, 1, 0.68, 1] }}
    >
      {children}
    </motion.div>
  );
}
