"use client";

import Link from "next/link";
import { aboutContent } from "@/content/about";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * En-tête de la page À propos : hero sombre sur deux plans.
 * Le texte occupe la gauche sur fond bleu marine profond ; la photographie,
 * plein cadre à droite (desktop) ou sous le texte (mobile), se fond dans le fond.
 */
export function AboutHero() {
  const { hero } = aboutContent;

  return (
    <section
      aria-labelledby="about-hero-title"
      className="theme-dark grain relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-deep text-cotton"
    >
      {/* Photographie plein cadre — desktop */}
      <div className="absolute inset-y-0 right-0 hidden w-[45%] lg:block">
        <ImageReveal
          image={hero.image}
          fill
          priority
          reveal={false}
          parallax={4}
          sizes="45vw"
          quality={82}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/35 to-navy-deep/5"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/50"
        />
      </div>

      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute left-0 top-0 h-72 w-36 text-cotton opacity-[0.05]"
      />

      <div className="shell relative z-10 flex w-full flex-1 flex-col justify-end pb-10 pt-32 lg:pb-16 lg:pt-40">
        <div className="lg:max-w-[52%]">
          <Reveal y={12} duration={0.8} delay={0.15}>
            <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
          </Reveal>

          <RevealLines
            as="h1"
            id="about-hero-title"
            lines={hero.titleLines}
            className="type-hero mt-6 text-cotton"
            accentClassName="text-beige-light"
            delay={0.25}
            stagger={0.11}
            animateOnMount
          />

          <Reveal delay={0.7} className="mt-8">
            <p className="type-lead max-w-xl text-cotton/75">{hero.description}</p>
          </Reveal>

          <Reveal delay={0.82}>
            <div className="mt-10 flex flex-col gap-5 border-t border-cotton/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <dl className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <div>
                  <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-cotton/45">
                    Création
                  </dt>
                  <dd className="mt-1.5 font-display text-[1.15rem] italic text-beige-light">
                    {hero.meta.founded}
                  </dd>
                </div>
                <span aria-hidden="true" className="hidden h-8 w-px bg-cotton/15 sm:block" />
                <div>
                  <dt className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-cotton/45">
                    Implantation
                  </dt>
                  <dd className="mt-1.5 font-display text-[1.15rem] text-cotton">
                    {hero.meta.location}
                  </dd>
                </div>
              </dl>

              <Link
                href="#histoire"
                className="group inline-flex w-fit items-center gap-4"
                aria-label="Découvrir la suite de la page"
              >
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-cotton/60 transition-colors duration-500 group-hover:text-cotton">
                  {hero.scrollLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="relative block h-11 w-px overflow-hidden bg-cotton/20"
                >
                  <span className="animate-cue absolute inset-0 block bg-beige" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Photographie — mobile / tablette */}
        <div className="mt-12 lg:hidden">
          <ImageReveal
            image={hero.image}
            className="aspect-[4/3] w-full"
            sizes="100vw"
            reveal={false}
            parallax={3}
          />
        </div>
      </div>
    </section>
  );
}
