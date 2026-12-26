import { contactContent } from "@/content/contact";
import { company } from "@/config/company";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";

/**
 * En-tête de la page Contact sur fond coton : très grand titre, chapeau,
 * et rappel discret de l'implantation. Aucun formulaire : les coordonnées
 * directes prennent toute la place.
 */
export function ContactHero() {
  const { hero } = contactContent;

  return (
    <section
      aria-labelledby="contact-hero-title"
      className="relative overflow-hidden bg-cotton pb-12 pt-32 sm:pb-14 sm:pt-36 lg:pb-16 lg:pt-44"
    >
      <div
        aria-hidden="true"
        className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-28 text-navy opacity-[0.045] sm:w-36"
      />

      <div className="shell">
        <Reveal y={12} duration={0.8}>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
        </Reveal>

        <RevealLines
          as="h1"
          id="contact-hero-title"
          lines={hero.titleLines}
          className="type-hero mt-6 text-navy"
          accentClassName="text-beige-deep"
          delay={0.15}
          stagger={0.11}
          animateOnMount
        />

        <div className="mt-10 grid gap-6 border-t border-navy/12 pt-7 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-x-10 lg:pt-8">
          <Reveal delay={0.6} className="lg:col-span-6">
            <p className="type-lead max-w-xl text-charcoal/70">{hero.description}</p>
          </Reveal>

          <Reveal
            delay={0.7}
            className="flex flex-col gap-2 lg:col-span-5 lg:col-start-8 lg:items-end lg:text-right"
          >
            <p className="type-eyebrow text-beige-deep">Mégrine, Ben Arous — Tunisie</p>
            <p className="text-[0.86rem] leading-relaxed text-charcoal/55">
              {company.address.street}
              <br />
              {company.address.area}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
