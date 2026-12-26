import type { ExpertiseChapter as ExpertiseChapterData } from "@/content/expertise";
import type { TitleLine } from "@/content/types";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { cn } from "@/lib/utils";

type ExpertiseChapterProps = {
  chapter: ExpertiseChapterData;
  /** Position dans la liste (0 à 5) : alterne les fonds et le sens de composition. */
  index: number;
};

/**
 * Chapitre éditorial du savoir-faire : grande photographie et texte se
 * répondent en colonnes alternées (image à gauche / à droite selon le chapitre).
 */
export function ExpertiseChapter({ chapter, index }: ExpertiseChapterProps) {
  const titleLines: TitleLine[] = [[{ text: chapter.title }]];
  const onWhite = index % 2 === 0;

  return (
    <section
      id={chapter.id}
      aria-labelledby={`${chapter.id}-title`}
      className={cn(
        "relative scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-32",
        onWhite ? "bg-white" : "bg-cotton",
      )}
    >
      <div className="shell">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:items-center lg:gap-x-10 xl:gap-x-16">
          {/* Photographie */}
          <div
            className={cn(
              "relative lg:col-span-6",
              chapter.reverse && "lg:order-2 lg:col-start-7",
            )}
          >
            <div
              aria-hidden="true"
              className={cn(
                "absolute hidden h-36 w-36 border border-beige/80 lg:block",
                chapter.reverse ? "-right-4 -top-4" : "-left-4 -top-4",
              )}
            />
            <ImageReveal
              image={chapter.image}
              className="aspect-[4/3] w-full lg:aspect-[4/5]"
              sizes="(min-width: 1024px) 48vw, 100vw"
              parallax={4}
              zoomOnHover
              quality={80}
            />
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-navy/10 pt-3">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-charcoal/50">
                {chapter.caption}
              </p>
              <span className="type-eyebrow text-beige-deep">{chapter.number}</span>
            </div>
          </div>

          {/* Texte */}
          <div
            className={cn(
              "lg:col-span-5",
              chapter.reverse ? "lg:order-1 lg:col-start-1" : "lg:col-start-8",
            )}
          >
            <Reveal y={16} duration={0.8}>
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="font-display text-[clamp(2.5rem,3.8vw,3.4rem)] italic leading-none text-beige-deep/80"
                >
                  {chapter.number}
                </span>
                <span aria-hidden="true" className="h-10 w-px bg-navy/15" />
                <Eyebrow>{chapter.kicker}</Eyebrow>
              </div>
            </Reveal>

            <RevealLines
              as="h2"
              id={`${chapter.id}-title`}
              lines={titleLines}
              className="type-h2 mt-5 text-navy"
              accentClassName="text-beige-deep"
            />

            <Reveal delay={0.1}>
              <p className="type-lead mt-6 font-medium text-navy/90">{chapter.lead}</p>
            </Reveal>

            <div className="mt-5 space-y-4">
              {chapter.paragraphs.map((paragraph) => (
                <Reveal key={paragraph}>
                  <p className="text-[0.96rem] leading-[1.8] text-charcoal/65">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <dl className="mt-8 border-t border-navy/12">
                {chapter.details.map((detail) => (
                  <div
                    key={detail.label}
                    className="grid gap-1.5 border-b border-navy/12 py-4 sm:grid-cols-[8rem_1fr] sm:gap-4"
                  >
                    <dt className="pt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-beige-deep">
                      {detail.label}
                    </dt>
                    <dd className="text-[0.92rem] leading-relaxed text-charcoal/70">
                      {detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
