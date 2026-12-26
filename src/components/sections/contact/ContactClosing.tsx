import { contactContent } from "@/content/contact";
import { company } from "@/config/company";
import { footerContent } from "@/content/shared";
import { Reveal } from "@/components/animations/Reveal";
import { RevealLines } from "@/components/animations/RevealLines";
import { ImageReveal } from "@/components/animations/ImageReveal";

/**
 * Bandeau photographique de clôture : la signature de marque sur une texture
 * textile macro, en écho au hero de la page d'accueil.
 */
export function ContactClosing() {
  const { closing } = contactContent;

  return (
    <section
      aria-labelledby="contact-closing-title"
      className="theme-dark relative isolate flex min-h-[62svh] items-center overflow-hidden bg-navy-deep text-cotton lg:min-h-[68svh]"
    >
      <ImageReveal
        image={closing.image}
        alt=""
        fill
        className="-z-10"
        sizes="100vw"
        parallax={5}
        quality={80}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(95deg,rgba(13,31,43,0.95)_0%,rgba(13,31,43,0.82)_40%,rgba(13,31,43,0.45)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/55"
      />

      <div className="shell relative z-10 w-full py-20 sm:py-24 lg:py-28">
        <RevealLines
          as="h2"
          id="contact-closing-title"
          lines={closing.titleLines}
          className="type-h2 max-w-4xl text-cotton"
          accentClassName="text-beige-light"
        />

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-cotton/15 pt-6 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cotton/55">
            <span>{footerContent.signature}</span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-cotton/20 sm:block" />
            <span>{company.address.short}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
