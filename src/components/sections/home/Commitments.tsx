import { homeContent } from "@/content/home";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";

/**
 * 05 — Nos engagements.
 * Section bleu marine : titre et colonne sticky à gauche, liste éditoriale
 * numérotée à droite, séparée par de simples filets — aucune carte.
 */
export function Commitments() {
  const { commitments } = homeContent;

  return (
    <section
      aria-labelledby="commitments-title"
      className="theme-dark relative overflow-hidden bg-navy py-24 text-cotton sm:py-32 lg:py-40 xl:py-44"
    >
      <div className="shell">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <Eyebrow number={commitments.number} tone="light">
                {commitments.eyebrow}
              </Eyebrow>

              <RevealLines
                as="h2"
                id="commitments-title"
                lines={commitments.titleLines}
                className="type-h2 mt-6 text-cotton"
                accentClassName="text-beige"
              />

              <Reveal delay={0.12}>
                <p className="type-lead mt-7 max-w-md text-cotton/65">
                  {commitments.description}
                </p>
              </Reveal>

              {/* Motif tissé décoratif */}
              <div
                aria-hidden="true"
                className="mt-14 hidden items-center gap-4 text-cotton/30 lg:flex"
              >
                <span className="weave-lines block h-12 w-36" />
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em]">
                  Depuis 2017
                </span>
              </div>
            </div>
          </div>

          <ul className="lg:col-span-6 lg:col-start-7">
            {commitments.items.map((item, index) => (
              <Reveal
                as="li"
                key={item.number}
                delay={index * 0.06}
                className="group border-t border-cotton/15 py-8 last:border-b lg:py-11"
              >
                <div className="grid grid-cols-[2.5rem_1fr] gap-x-4 sm:grid-cols-[4rem_1fr] lg:gap-x-8">
                  <span className="pt-2 text-[0.64rem] font-semibold tracking-[0.24em] text-beige">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-display text-[clamp(2rem,3.6vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.012em] text-cotton transition-colors duration-500 group-hover:text-beige-light">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-lg text-[0.97rem] leading-relaxed text-cotton/60">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
