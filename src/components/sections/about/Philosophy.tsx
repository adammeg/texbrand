import { aboutContent } from "@/content/about";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * 03 — Notre philosophie.
 * Rupture sombre : portrait d'une machine d'exception et citation-manifeste
 * mise en scène en grandes lignes Playfair.
 */
export function Philosophy() {
  const { philosophy } = aboutContent;

  return (
    <section
      id="philosophie"
      aria-labelledby="philosophie-title"
      className="theme-dark relative scroll-mt-20 overflow-hidden bg-navy py-24 text-cotton sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-40 text-cotton opacity-[0.045]"
      />

      <div className="shell">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:items-center lg:gap-x-10 xl:gap-x-14">
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 hidden h-36 w-36 border border-beige/45 lg:block"
            />
            <ImageReveal
              image={philosophy.image}
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 40vw, 100vw"
              parallax={4}
              zoomOnHover
              quality={80}
            />
            <p className="mt-4 border-t border-cotton/15 pt-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cotton/50">
              {philosophy.caption}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Eyebrow number={philosophy.number} tone="light">
              {philosophy.eyebrow}
            </Eyebrow>

            <RevealLines
              as="h2"
              id="philosophie-title"
              lines={philosophy.quoteLines}
              className="mt-7 font-display text-[clamp(1.9rem,3.05vw,2.9rem)] font-medium leading-[1.14] tracking-[-0.015em] text-cotton"
              accentClassName="text-beige-light"
            />

            <Reveal delay={0.15}>
              <p className="type-lead mt-8 max-w-xl text-cotton/70">{philosophy.paragraph}</p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-10 flex items-center gap-4 border-t border-cotton/15 pt-6">
                <span
                  aria-hidden="true"
                  className="weave-lines block h-8 w-20 shrink-0 text-beige/70"
                />
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-beige-light">
                  {philosophy.signature}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
