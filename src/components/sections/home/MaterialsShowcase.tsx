import { homeContent } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * 04 — La matière.
 * Rupture visuelle pleine largeur sur fond bleu marine : grande photographie
 * macro, panneau éditorial qui chevauche l'image, seconde image en décalé.
 */
export function MaterialsShowcase() {
  const { materials } = homeContent;

  return (
    <section
      aria-labelledby="materials-title"
      className="theme-dark relative overflow-hidden bg-navy-deep py-24 text-cotton sm:py-32 lg:py-40 xl:py-44"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute right-0 top-0 h-72 w-44 text-cotton opacity-[0.06]"
      />

      <div className="shell">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
          {/* Colonne gauche : image principale + panneau texte en chevauchement */}
          <div className="lg:col-span-8">
            <p className="mb-3 text-right text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cotton/50">
              {materials.captionMain}
            </p>
            <ImageReveal
              image={materials.imageMain}
              className="aspect-[4/3] w-full lg:aspect-[16/10]"
              sizes="(min-width: 1024px) 64vw, 100vw"
              parallax={5}
              zoomOnHover
            />

            <div className="relative z-10 mt-8 lg:-mt-28 lg:mr-20 lg:bg-navy-deep lg:p-10 xl:-mt-32 xl:mr-28 xl:p-14">
              <Eyebrow number={materials.number} tone="light">
                {materials.eyebrow}
              </Eyebrow>

              <RevealLines
                as="h2"
                id="materials-title"
                lines={materials.titleLines}
                className="type-h2 mt-6 text-cotton"
                accentClassName="text-beige"
              />

              <Reveal delay={0.12}>
                <p className="type-lead mt-7 max-w-xl text-cotton/70">{materials.description}</p>
              </Reveal>

              <Reveal delay={0.2}>
                <ul className="mt-9 grid max-w-xl grid-cols-2 border-t border-cotton/15 sm:grid-cols-4">
                  {materials.keywords.map((keyword) => (
                    <li
                      key={keyword}
                      className="border-b border-cotton/15 py-3.5 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-beige sm:border-b-0 sm:border-r sm:last:border-r-0"
                    >
                      {keyword}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>

          {/* Colonne droite : seconde image, décalée vers le bas */}
          <div className="lg:col-span-4 lg:mt-36">
            <ImageReveal
              image={materials.imageSecondary}
              className="aspect-[4/5] w-full lg:aspect-[3/4]"
              sizes="(min-width: 1024px) 30vw, 100vw"
              parallax={4}
              zoomOnHover
              delay={0.1}
            />
            <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cotton/50">
              {materials.captionSecondary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
