import { aboutContent } from "@/content/about";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * 01 — Notre histoire.
 * Récit en colonne gauche, grand portrait d'atelier à droite, repères
 * chronologiques sobres séparés par de simples filets.
 */
export function Story() {
  const { story } = aboutContent;

  return (
    <section
      id="histoire"
      aria-labelledby="histoire-title"
      className="relative scroll-mt-20 overflow-hidden bg-cotton py-24 sm:py-32 lg:py-40"
    >
      <div className="shell">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          <div className="lg:col-span-5 lg:pt-8">
            <Eyebrow number={story.number}>{story.eyebrow}</Eyebrow>

            <RevealLines
              as="h2"
              id="histoire-title"
              lines={story.titleLines}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />

            <div className="mt-8 space-y-5">
              {story.paragraphs.map((paragraph) => (
                <Reveal key={paragraph}>
                  <p className="type-lead text-charcoal/70">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.12}>
              <dl className="mt-12 border-t border-navy/10">
                {story.markers.map((marker) => (
                  <div
                    key={marker.value}
                    className="grid gap-2 border-b border-navy/10 py-5 sm:grid-cols-[10rem_1fr] sm:gap-5"
                  >
                    <dt className="font-display text-[1.5rem] italic leading-tight text-beige-deep">
                      {marker.value}
                    </dt>
                    <dd className="text-[0.93rem] leading-relaxed text-charcoal/65">
                      {marker.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 hidden h-40 w-40 border border-beige/70 lg:block"
            />
            <ImageReveal
              image={story.image}
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 48vw, 100vw"
              parallax={4}
              zoomOnHover
              quality={80}
            />
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-navy/10 pt-3">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-charcoal/50">
                {story.caption}
              </p>
              <span className="type-eyebrow text-beige-deep">{story.number}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
