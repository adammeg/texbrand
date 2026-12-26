import { images } from "@/content/images";
import { contactCtaContent, footerContent } from "@/content/shared";
import { company } from "@/config/company";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

type ContactCtaProps = {
  /** Index éditorial affiché devant le libellé (ex. "05", "06"). */
  index?: string;
  /** Libellé de section (par défaut « Contact »). */
  label?: string;
  /** Titre d'accessibilité unique si plusieurs CTA cohabitent sur une page. */
  titleId?: string;
};

/**
 * 07 — Appel à l'action final (partagé par l'accueil et les pages internes).
 * Photographie plein cadre sur fond bleu marine, très grand titre, un seul bouton.
 */
export function ContactCta({
  index = "05",
  label = contactCtaContent.eyebrow,
  titleId = "contact-cta-title",
}: ContactCtaProps) {
  const c = contactCtaContent;

  return (
    <section
      aria-labelledby={titleId}
      className="theme-dark relative isolate flex min-h-[74svh] items-center overflow-hidden bg-navy-deep text-cotton lg:min-h-[80svh]"
    >
      <ImageReveal
        image={images.ctaAtelier}
        alt=""
        fill
        className="-z-10"
        sizes="100vw"
        parallax={6}
        quality={80}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgba(13,31,43,0.95)_0%,rgba(13,31,43,0.84)_38%,rgba(13,31,43,0.52)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/55"
      />

      <div className="shell w-full py-24 sm:py-28 lg:py-36">
        <div className="max-w-4xl">
          <Eyebrow number={index} tone="light">
            {label}
          </Eyebrow>

          <RevealLines
            as="h2"
            id={titleId}
            lines={c.titleLines}
            className="type-h2 mt-6 text-cotton"
            accentClassName="text-beige-light"
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="type-lead max-w-md text-cotton/70">{c.description}</p>
            </Reveal>
            <Reveal delay={0.2} className="lg:col-span-6 lg:justify-self-end">
              <Button href={c.cta.href} variant="cotton">
                {c.cta.label}
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.28}>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-cotton/15 pt-6 text-[0.64rem] font-semibold uppercase tracking-[0.22em] text-cotton/55">
              <span>{footerContent.signature}</span>
              <span aria-hidden="true" className="hidden h-3 w-px bg-cotton/20 sm:block" />
              <span>{company.address.short}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
