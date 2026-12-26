import { aboutContent } from "@/content/about";
import { company } from "@/config/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * 05 — Notre implantation.
 * Plan sombre en deux colonnes : récit et adresse à gauche, détail de tissage
 * à droite, suivi du bouton de contact.
 */
export function Location() {
  const { location } = aboutContent;

  return (
    <section
      id="implantation"
      aria-labelledby="implantation-title"
      className="theme-dark relative scroll-mt-20 overflow-hidden bg-navy-deep py-24 text-cotton sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute left-0 top-0 h-64 w-36 text-cotton opacity-[0.05]"
      />

      <div className="shell">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:items-center lg:gap-x-10 xl:gap-x-14">
          <div className="lg:col-span-6">
            <Eyebrow number={location.number} tone="light">
              {location.eyebrow}
            </Eyebrow>

            <RevealLines
              as="h2"
              id="implantation-title"
              lines={location.titleLines}
              className="type-h2 mt-6 text-cotton"
              accentClassName="text-beige-light"
            />

            <div className="mt-8 space-y-5">
              {location.paragraphs.map((paragraph) => (
                <Reveal key={paragraph}>
                  <p className="type-lead max-w-xl text-cotton/70">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <div className="mt-10 grid gap-6 border-t border-cotton/15 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-cotton/45">
                    Adresse
                  </p>
                  <address className="mt-2.5 text-[1rem] not-italic leading-relaxed text-cotton/85">
                    {company.address.full}
                  </address>
                </div>
                <Button href={location.cta.href} variant="cotton" className="sm:justify-self-end">
                  {location.cta.label}
                </Button>
              </div>
            </Reveal>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <div
              aria-hidden="true"
              className="absolute -right-4 -top-4 hidden h-36 w-36 border border-beige/50 lg:block"
            />
            <ImageReveal
              image={location.image}
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 40vw, 100vw"
              parallax={4}
              zoomOnHover
              quality={80}
            />
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-cotton/15 pt-3">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cotton/50">
                {location.caption}
              </p>
              <span className="type-eyebrow text-beige">{location.number}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
