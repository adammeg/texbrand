import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { expertiseContent } from "@/content/expertise";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";

/**
 * Sommaire éditorial : les six chapitres de la page, présentés comme un index
 * numéroté cliquable qui mène directement à chaque section.
 */
export function ExpertiseIndex() {
  const { index } = expertiseContent;

  return (
    <section
      id="parcours"
      aria-labelledby="parcours-title"
      className="relative scroll-mt-20 overflow-hidden bg-cotton py-24 sm:py-28 lg:py-32"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>{index.eyebrow}</Eyebrow>
            <RevealLines
              as="h2"
              id="parcours-title"
              lines={[[{ text: index.title }]]}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-charcoal/65">{index.description}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid border-t border-navy/12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {index.items.map((item, itemIndex) => (
            <Reveal
              as="li"
              key={item.id}
              delay={(itemIndex % 3) * 0.05}
              className="border-b border-navy/12"
            >
              <Link
                href={`#${item.id}`}
                className="group flex h-full flex-col justify-between gap-10 py-7 lg:pr-10 lg:py-9"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[0.62rem] font-semibold tracking-[0.24em] text-beige-deep">
                    {item.number}
                  </span>
                  <ArrowDownRight
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className="h-5 w-5 text-beige-deep transition-transform duration-500 ease-lux group-hover:translate-x-1 group-hover:translate-y-1"
                  />
                </div>
                <h3 className="font-display text-[clamp(1.65rem,2.4vw,2.2rem)] font-medium leading-[1.06] tracking-[-0.012em] text-navy">
                  {item.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
