import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";
import { cn } from "@/lib/utils";

/**
 * 06 — Aperçu de la galerie.
 * Collage photographique asymétrique sur fond coton : six images de formats
 * variés, décalées verticalement, avec légendes numérotées façon planche éditoriale.
 */
export function GalleryPreview() {
  const { gallery } = homeContent;

  return (
    <section
      aria-labelledby="gallery-preview-title"
      className="relative overflow-hidden bg-cotton py-24 sm:py-32 lg:py-40 xl:py-44"
    >
      <div className="shell">
        {/* En-tête */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow number="05">{gallery.eyebrow}</Eyebrow>
            <RevealLines
              as="h2"
              id="gallery-preview-title"
              lines={gallery.titleLines}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />
          </div>
          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <p className="type-lead max-w-md text-charcoal/70">{gallery.description}</p>
            <Button href={gallery.cta.href} variant="outline-dark" className="mt-7">
              {gallery.cta.label}
            </Button>
          </Reveal>
        </div>

        {/* Collage */}
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 lg:mt-20 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-0">
          {gallery.items.map((item) => (
            <figure key={item.index} className={cn("flex flex-col", item.figureClassName)}>
              <div className={cn("relative w-full overflow-hidden bg-cotton-deep", item.aspectClassName)}>
                <Link
                  href={gallery.cta.href}
                  aria-label={`${item.label} — voir la galerie`}
                  className="group absolute inset-0 block"
                >
                  <ImageReveal
                    image={item.image}
                    alt=""
                    fill
                    reveal={false}
                    zoomOnHover
                    sizes="(min-width: 1024px) 40vw, 50vw"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 z-10 bg-navy-deep/0 transition-colors duration-700 group-hover:bg-navy-deep/25"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 z-20 flex h-9 w-9 translate-y-2 items-center justify-center bg-cotton text-navy opacity-0 transition-all duration-500 ease-lux group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />
                  </span>
                </Link>
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-navy/10 pt-2.5">
                <span className="flex items-baseline gap-2.5">
                  <span className="text-[0.58rem] font-semibold tracking-[0.22em] text-beige-deep">
                    {item.index}
                  </span>
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-charcoal/65">
                    {item.label}
                  </span>
                </span>
                <span className="text-[0.58rem] font-medium uppercase tracking-[0.18em] text-charcoal/40">
                  {item.index} / 06
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Lien texte complémentaire sur mobile */}
        <div className="mt-10 flex justify-center lg:hidden">
          <Link
            href={gallery.cta.href}
            className="link-reveal inline-flex items-center gap-2 pb-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-navy"
          >
            Parcourir toute la galerie
            <ArrowRight aria-hidden="true" strokeWidth={1.6} className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
