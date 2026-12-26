"use client";

import Link from "next/link";
import { expertiseContent } from "@/content/expertise";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * En-tête de la page Notre savoir-faire.
 * Hero immersif plein écran sur une photographie de métier à tisser, voilé de
 * bleu marine ; en bas, un sommaire rapide des six chapitres (desktop).
 */
export function ExpertiseHero() {
  const { hero, index } = expertiseContent;

  return (
    <section
      aria-labelledby="expertise-hero-title"
      className="theme-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-navy-deep text-cotton"
    >
      <div className="absolute inset-0 -z-10">
        <ImageReveal
          image={hero.image}
          fill
          priority
          reveal={false}
          parallax={5}
          sizes="100vw"
          quality={82}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(13,31,43,0.96)_0%,rgba(13,31,43,0.82)_38%,rgba(13,31,43,0.36)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-navy-deep/60"
        />
      </div>

      <div className="shell relative z-10 flex w-full flex-1 flex-col justify-end pb-8 pt-32 sm:pb-10 lg:pb-12 lg:pt-40">
        <Reveal y={12} duration={0.8} delay={0.2}>
          <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
        </Reveal>

        <RevealLines
          as="h1"
          id="expertise-hero-title"
          lines={hero.titleLines}
          className="type-hero mt-6 max-w-5xl text-cotton sm:mt-7"
          accentClassName="text-beige-light"
          delay={0.3}
          stagger={0.11}
          animateOnMount
        />

        <div className="mt-9 grid gap-8 border-t border-cotton/15 pt-7 lg:mt-12 lg:grid-cols-12 lg:items-end lg:pt-8">
          <Reveal delay={0.75} className="lg:col-span-7">
            <p className="type-lead max-w-xl text-cotton/75">{hero.description}</p>
            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cotton/55">
              {hero.meta.map((item, metaIndex) => (
                <li key={item} className="flex items-center gap-5">
                  {metaIndex > 0 && (
                    <span aria-hidden="true" className="h-3 w-px bg-cotton/25" />
                  )}
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.85} className="flex lg:col-span-5 lg:justify-end">
            <Link href="#parcours" className="group inline-flex items-center gap-4">
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-cotton/60 transition-colors duration-500 group-hover:text-cotton">
                {hero.scrollLabel}
              </span>
              <span
                aria-hidden="true"
                className="relative block h-11 w-px overflow-hidden bg-cotton/20"
              >
                <span className="animate-cue absolute inset-0 block bg-beige" />
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Accès rapide aux six chapitres — desktop */}
        <Reveal delay={0.95} className="mt-8 hidden lg:block">
          <nav aria-label="Accès rapide aux chapitres" className="grid grid-cols-6 border-t border-cotton/15">
            {index.items.map((item, itemIndex) => (
              <Link
                key={item.id}
                href={`#${item.id}`}
                className={`group relative py-4 pr-4 ${itemIndex > 0 ? "pl-5" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-4 h-9 w-px bg-cotton/15 ${itemIndex === 0 ? "hidden" : ""}`}
                />
                <span className="block text-[0.58rem] font-semibold tracking-[0.24em] text-beige">
                  {item.number}
                </span>
                <span className="mt-1.5 block text-[0.8rem] font-medium leading-snug text-cotton/70 transition-colors duration-500 group-hover:text-cotton">
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-3 block h-px w-6 bg-beige/50 transition-all duration-500 ease-lux group-hover:w-14 group-hover:bg-beige"
                />
              </Link>
            ))}
          </nav>
        </Reveal>
      </div>
    </section>
  );
}
