import { galleryContent } from "@/content/gallery";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";

/**
 * Appel à l'action de fin de galerie : bandeau bleu marine profond, titre
 * éditorial en deux lignes et bouton de contact.
 */
export function GalleryClosing() {
  const { closing } = galleryContent;

  return (
    <section
      aria-labelledby="gallery-closing-title"
      className="theme-dark relative overflow-hidden bg-navy-deep py-24 text-cotton sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-40 text-cotton opacity-[0.05]"
      />

      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-8">
            <Eyebrow tone="light">{closing.eyebrow}</Eyebrow>
            <RevealLines
              as="h2"
              id="gallery-closing-title"
              lines={closing.titleLines}
              className="type-h2 mt-6 text-cotton"
              accentClassName="text-beige-light"
            />
          </div>

          <Reveal delay={0.12} className="lg:col-span-4 lg:pb-1">
            <p className="text-[0.98rem] leading-relaxed text-cotton/65">{closing.description}</p>
            <Button href={closing.cta.href} variant="cotton" className="mt-7">
              {closing.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
