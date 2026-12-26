import { homeContent } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * 02 — Qui sommes-nous ?
 * Composition asymétrique : grande photographie verticale à gauche (décalée),
 * bloc éditorial à droite avec repères factuels et appel à l'action.
 */
export function CompanyIntro() {
  const { intro } = homeContent;

  return (
    <section
      id="qui-sommes-nous"
      aria-labelledby="intro-title"
      className="relative scroll-mt-20 overflow-hidden bg-cotton py-24 sm:py-32 lg:py-40 xl:py-44"
    >
      <div className="shell">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:items-start lg:gap-x-8 xl:gap-x-12">
          {/* Photographie */}
          <div className="relative lg:col-span-6 lg:mt-12">
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 hidden h-36 w-36 border border-beige/70 sm:block lg:-right-5 lg:-top-5 lg:h-44 lg:w-44"
            />
            <ImageReveal
              image={intro.image}
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 46vw, 100vw"
              parallax={4}
              zoomOnHover
              quality={80}
            />
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-charcoal/50">
                {intro.caption}
              </p>
              <p className="type-eyebrow text-beige-deep">{intro.number}</p>
            </div>
          </div>

          {/* Texte */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-16">
            <Eyebrow number={intro.number}>{intro.eyebrow}</Eyebrow>

            <RevealLines
              as="h2"
              id="intro-title"
              lines={intro.titleLines}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />

            <Reveal delay={0.12} className="mt-8">
              <p className="type-lead text-charcoal/70">{intro.description}</p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-10 border-t border-navy/10">
                {intro.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-navy/10 py-4 sm:grid-cols-[9rem_1fr]"
                  >
                    <dt className="pt-1 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-charcoal/50">
                      {fact.label}
                    </dt>
                    <dd className="font-display text-[1.12rem] leading-snug text-navy sm:text-[1.2rem]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.28} className="mt-9">
              <Button href={intro.cta.href} variant="outline-dark">
                {intro.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
