import { Info } from "lucide-react";
import { galleryContent } from "@/content/gallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";

/**
 * En-tête éditorial de la galerie sur fond coton : très grand titre en deux
 * lignes, chapeau et compteur, puis la mention transparente sur les visuels
 * d'illustration.
 */
export function GalleryHero() {
  const { hero } = galleryContent;

  return (
    <section
      aria-labelledby="gallery-hero-title"
      className="relative overflow-hidden bg-cotton pb-12 pt-32 sm:pb-14 sm:pt-36 lg:pb-16 lg:pt-44"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-28 text-navy opacity-[0.045] sm:w-36"
      />

      <div className="shell">
        <Reveal y={12} duration={0.8}>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
        </Reveal>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-8">
          <RevealLines
            as="h1"
            id="gallery-hero-title"
            lines={hero.titleLines}
            className="font-display text-[clamp(2.45rem,7.4vw,6.4rem)] font-medium leading-[1.0] tracking-[-0.022em] text-navy lg:col-span-8"
            accentClassName="text-beige-deep"
            delay={0.15}
            stagger={0.1}
            animateOnMount
          />

          <Reveal delay={0.55} className="lg:col-span-3 lg:col-start-10 lg:pb-2">
            <p className="type-lead max-w-md text-charcoal/70">{hero.description}</p>
            <p className="type-eyebrow mt-6 text-beige-deep">{hero.meta}</p>
          </Reveal>
        </div>

        <Reveal delay={0.7}>
          <p className="mt-12 flex max-w-3xl items-start gap-3 border-t border-navy/12 pt-6 text-[0.8rem] leading-relaxed text-charcoal/60 lg:mt-16">
            <Info
              aria-hidden="true"
              strokeWidth={1.6}
              className="mt-0.5 h-4 w-4 shrink-0 text-beige-deep"
            />
            <span>{hero.note}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
