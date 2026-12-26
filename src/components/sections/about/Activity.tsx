import Link from "next/link";
import { aboutContent } from "@/content/about";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * 02 — Notre activité.
 * Les quatre axes de l'activité sont présentés comme un sommaire éditorial
 * numéroté (liens vers les chapitres du savoir-faire), suivi d'une large vue d'atelier.
 */
export function Activity() {
  const { activity } = aboutContent;

  return (
    <section
      id="activite"
      aria-labelledby="activite-title"
      className="relative scroll-mt-20 overflow-hidden bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow number={activity.number}>{activity.eyebrow}</Eyebrow>
            <RevealLines
              as="h2"
              id="activite-title"
              lines={activity.titleLines}
              className="type-h2 mt-6 text-navy"
              accentClassName="text-beige-deep"
            />
          </div>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-charcoal/65">
              {activity.description}
            </p>
            <TextLink href="/savoir-faire" arrow="up-right" className="mt-5 text-navy">
              {activity.linkLabel}
            </TextLink>
          </Reveal>
        </div>

        <ul className="mt-14 border-t border-navy/10">
          {activity.items.map((item, index) => (
            <Reveal
              as="li"
              key={item.id}
              delay={index * 0.05}
              className="group border-b border-navy/10"
            >
              <Link
                href={`/savoir-faire#${item.id}`}
                className="grid gap-x-6 gap-y-2.5 py-7 sm:grid-cols-[4rem_1fr] lg:grid-cols-[5rem_minmax(0,1fr)_minmax(0,1fr)] lg:items-baseline lg:py-9"
              >
                <span className="text-[0.64rem] font-semibold tracking-[0.24em] text-beige-deep">
                  {item.number}
                </span>
                <h3 className="font-display text-[clamp(1.55rem,2.4vw,2.2rem)] font-medium leading-[1.08] tracking-[-0.012em] text-navy transition-colors duration-500 group-hover:text-beige-deep">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-charcoal/65 lg:pr-4">
                  {item.description}
                </p>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 lg:mt-20">
          <div className="relative">
            <ImageReveal
              image={activity.image}
              className="aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
              sizes="(min-width: 1024px) 92vw, 100vw"
              parallax={5}
              zoomOnHover
              quality={80}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-navy-deep/75 via-navy-deep/20 to-transparent p-5 sm:p-7">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cotton/85">
                {activity.caption}
              </p>
              <span className="hidden font-display text-[1.05rem] italic text-beige-light sm:block">
                {activity.number}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
