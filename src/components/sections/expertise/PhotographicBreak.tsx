import type { PhotographicBreak } from "@/content/expertise";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * Respiration photographique pleine largeur entre deux chapitres :
 * image voilée de bleu marine et courte formule typographique centrée.
 */
export function PhotographicBreak({ item }: { item: PhotographicBreak }) {
  return (
    <section
      aria-label={item.caption}
      className="theme-dark relative isolate flex min-h-[60svh] items-center overflow-hidden bg-navy-deep text-cotton sm:min-h-[68svh]"
    >
      <ImageReveal
        image={item.image}
        alt=""
        fill
        className="-z-10"
        sizes="100vw"
        parallax={6}
        quality={80}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(13,31,43,0.32)_0%,rgba(13,31,43,0.8)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/80 via-transparent to-navy-deep/50"
      />

      <div className="shell relative w-full py-20 sm:py-24">
        <RevealLines
          as="p"
          lines={item.lines}
          className="type-h2 mx-auto max-w-4xl text-center text-cotton"
          accentClassName="text-beige-light"
        />
        <p className="mt-6 text-center text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-cotton/55">
          {item.caption}
        </p>
      </div>
    </section>
  );
}
