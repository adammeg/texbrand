import { aboutContent } from "@/content/about";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";

/**
 * 04 — Notre mission et nos valeurs.
 * Déclaration de mission en ouverture, puis quatre valeurs en colonnes
 * éditoriales, chacune introduite par un simple filet supérieur.
 */
export function Mission() {
  const { mission } = aboutContent;

  return (
    <section
      id="mission"
      aria-labelledby="mission-title"
      className="relative scroll-mt-20 overflow-hidden bg-cotton py-24 sm:py-32 lg:py-40"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow number={mission.number}>{mission.eyebrow}</Eyebrow>
            <RevealLines
              as="h2"
              id="mission-title"
              lines={mission.titleLines}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="type-lead text-charcoal/70">{mission.description}</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 flex items-center gap-5 lg:mt-24">
          <p className="type-eyebrow text-beige-deep">{mission.valuesLabel}</p>
          <span aria-hidden="true" className="h-px flex-1 bg-navy/10" />
        </Reveal>

        <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
          {mission.values.map((value, index) => (
            <Reveal
              as="li"
              key={value.number}
              delay={index * 0.06}
              className="border-t border-navy/15 pt-6"
            >
              <span className="text-[0.62rem] font-semibold tracking-[0.24em] text-beige-deep">
                {value.number}
              </span>
              <h3 className="mt-3 font-display text-[clamp(1.7rem,2.2vw,2.15rem)] font-medium leading-none tracking-[-0.012em] text-navy">
                {value.title}
              </h3>
              <p className="mt-4 text-[0.93rem] leading-relaxed text-charcoal/65">
                {value.description}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
