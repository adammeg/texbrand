"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import type { SiteImage } from "@/content/images";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  image: SiteImage;
  /** Remplace le texte alternatif du registre (ex. "" pour une image purement décorative). */
  alt?: string;
  /** Classes du conteneur (dimensions, aspect-ratio, position dans la grille…). */
  className?: string;
  /** Attribut sizes de next/image — à adapter à la largeur d'affichage réelle. */
  sizes?: string;
  /** Image de premier plan (LCP) : chargée en priorité. */
  priority?: boolean;
  delay?: number;
  /** Amplitude du parallaxe en % (0 = aucun). */
  parallax?: number;
  /** Révélation par volet (clip-path) + zoom arrière au scroll. */
  reveal?: boolean;
  /** Léger zoom au survol du groupe parent (.group). */
  zoomOnHover?: boolean;
  /** Remplit un parent positionné (absolute inset-0) au lieu d'être relative. */
  fill?: boolean;
  imageClassName?: string;
  quality?: number;
  overlay?: ReactNode;
  children?: ReactNode;
};

/**
 * Vignette éditoriale : volet photographique qui se dévoile au scroll,
 * léger parallaxe interne, zoom arrière à l'apparition et zoom au survol.
 *
 * IMPORTANT : l'observation (whileInView) est portée par le cadre externe,
 * jamais par les éléments découpés par le volet. IntersectionObserver mesure
 * la surface visible après découpe : un élément déjà masqué par clip-path ou
 * par overflow-hidden ne déclencherait jamais sa propre révélation.
 * Les volets intérieurs sont donc pilotés par variantes depuis le parent.
 */
export function ImageReveal({
  image,
  alt,
  className,
  sizes = "100vw",
  priority = false,
  delay = 0,
  parallax = 0,
  reveal = true,
  zoomOnHover = false,
  fill = false,
  imageClassName,
  quality = 78,
  overlay,
  children,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const amplitude = reduce || !parallax ? 0 : parallax;
  const y = useTransform(scrollYProgress, [0, 1], [`-${amplitude}%`, `${amplitude}%`]);
  const doReveal = reveal && !reduce;

  return (
    <motion.div
      ref={ref}
      data-reveal
      className={cn(
        "group/isr overflow-hidden bg-cotton-deep",
        fill ? "absolute inset-0 h-full w-full" : "relative",
        className,
      )}
      initial={doReveal ? "hidden" : false}
      whileInView={doReveal ? "show" : undefined}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -4% 0px" }}
    >
      <motion.div
        data-reveal
        className="absolute inset-0 h-full w-full"
        variants={{
          hidden: { clipPath: "inset(0 0 100% 0)" },
          show: {
            clipPath: "inset(0 0 0% 0)",
            transition: { duration: 1.25, delay, ease: EASE },
          },
        }}
      >
        <motion.div
          className={cn(
            amplitude > 0 ? "-inset-y-[8%] absolute inset-x-0" : "absolute inset-0",
          )}
          style={amplitude > 0 ? { y } : undefined}
        >
          <motion.div
            data-reveal
            className="relative h-full w-full"
            variants={{
              hidden: { scale: 1.15 },
              show: {
                scale: 1,
                transition: { duration: 1.6, delay: delay + 0.05, ease: EASE },
              },
            }}
          >
            <div
              className={cn(
                "relative h-full w-full",
                zoomOnHover &&
                  "transition-transform duration-[1700ms] ease-lux group-hover/isr:scale-[1.045]",
              )}
            >
              <Image
                src={image.src}
                alt={alt ?? image.alt}
                fill
                sizes={sizes}
                placeholder="blur"
                blurDataURL={image.blurDataURL}
                preload={priority}
                quality={quality}
                className={cn("object-cover", imageClassName)}
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {overlay}
      {children}
    </motion.div>
  );
}
