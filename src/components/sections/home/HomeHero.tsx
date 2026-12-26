"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { homeContent } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { RevealLines } from "@/components/animations/RevealLines";
import { EASE } from "@/lib/motion";

/**
 * 01 — Hero cinématographique.
 * Photographie plein écran, lent travelling d'ouverture, voile bleu marine
 * pour la lisibilité, puis titre en trois temps révélé ligne par ligne.
 */
export function HomeHero() {
  const { hero } = homeContent;
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="grain theme-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-deep text-cotton"
    >
      {/* Photographie de fond + voiles */}
      <motion.div
        className="absolute inset-0 -z-10"
        style={reduce ? undefined : { y: backgroundY }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="100vw"
            placeholder="blur"
            blurDataURL={hero.image.blurDataURL}
            quality={82}
            className="object-cover object-[62%_center] lg:object-[60%_center]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(13,31,43,0.97)_0%,rgba(13,31,43,0.82)_32%,rgba(13,31,43,0.34)_66%,rgba(13,31,43,0.42)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/15 to-navy-deep/55"
        />
      </motion.div>

      {/* Contenu */}
      <motion.div
        className="shell relative z-10 flex flex-1 flex-col justify-end pb-8 pt-32 sm:pb-10 lg:pb-12 lg:pt-40"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="type-eyebrow flex flex-wrap items-center gap-x-3 gap-y-2 text-cotton/75"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
        >
          <span className="text-beige">{hero.brand}</span>
          <span aria-hidden="true" className="h-px w-8 bg-cotton/40" />
          <span>{hero.since}</span>
        </motion.p>

        <RevealLines
          as="h1"
          id="hero-title"
          lines={hero.titleLines}
          className="type-hero mt-6 max-w-5xl text-cotton sm:mt-8"
          accentClassName="text-beige-light"
          delay={0.6}
          stagger={0.11}
          animateOnMount
        />

        <div className="mt-10 grid gap-8 border-t border-cotton/15 pt-7 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-8">
          <motion.div
            className="lg:col-span-7 xl:col-span-6"
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.15, ease: EASE }}
          >
            <p className="type-lead max-w-xl text-cotton/75">{hero.description}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button href={hero.primaryCta.href} variant="cotton">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="outline-light">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center justify-between gap-6 lg:col-span-5 lg:justify-end xl:col-span-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.35, ease: EASE }}
          >
            <p className="hidden items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cotton/55 sm:flex">
              <span aria-hidden="true" className="h-px w-10 bg-cotton/30" />
              {hero.locationLabel}
            </p>
            <Link
              href="#qui-sommes-nous"
              className="group flex items-center gap-4"
              aria-label="Défiler vers la section Qui sommes-nous ?"
            >
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-cotton/60 transition-colors duration-500 group-hover:text-cotton">
                {hero.scrollLabel}
              </span>
              <span
                aria-hidden="true"
                className="relative block h-12 w-px overflow-hidden bg-cotton/20"
              >
                <span className="animate-cue absolute inset-0 block bg-beige" />
              </span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
