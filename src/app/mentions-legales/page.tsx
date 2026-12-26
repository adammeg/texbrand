import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { legalContent, type LegalSection } from "@/content/legal";
import { images } from "@/content/images";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/animations/Reveal";
import { JsonLd } from "@/components/layout/StructuredData";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description:
    "Mentions légales du site de TEXBRAND INTERNATIONAL : éditeur, responsabilité de publication, hébergement, propriété intellectuelle, données personnelles, liens externes et crédits photographiques.",
  path: "/mentions-legales",
  keywords: ["mentions légales", "TEXBRAND INTERNATIONAL", "éditeur du site"],
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Mentions légales", path: "/mentions-legales" },
]);

/** Crédits photographiques uniques, calculés depuis le registre des images. */
const photoCredits = (() => {
  const seen = new Set<string>();
  return Object.values(images).filter((image) => {
    if (seen.has(image.credit.source)) return false;
    seen.add(image.credit.source);
    return true;
  });
})();

function LegalSectionBlock({ section }: { section: LegalSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="scroll-mt-28 border-t border-navy/12 py-9 first:border-t-0 first:pt-0 lg:py-11"
    >
      <Reveal>
        <div className="flex items-baseline gap-4">
        <span className="text-[0.62rem] font-semibold tracking-[0.24em] text-beige-deep">
          {section.number}
        </span>
        <h2
          id={`${section.id}-title`}
          className="font-display text-[clamp(1.55rem,2.2vw,2.05rem)] font-medium leading-tight tracking-[-0.012em] text-navy"
        >
          {section.title}
        </h2>
      </div>

      <div className="mt-5 space-y-4 text-[0.95rem] leading-[1.8] text-charcoal/70">
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}

        {section.list && (
          <ul className="list-disc space-y-2 pl-5 marker:text-beige-deep">
            {section.list.map((entry) => (
              <li key={entry}>{entry}</li>
            ))}
          </ul>
        )}

        {section.id === "credits" && (
          <div className="pt-2">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-charcoal/55">
              Photographies d'illustration — Unsplash
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-0 border-t border-navy/10 sm:grid-cols-2">
              {photoCredits.map((image) => (
                <li
                  key={image.src}
                  className="flex items-center justify-between gap-4 border-b border-navy/10 py-2.5 text-[0.82rem] leading-snug"
                >
                  <a
                    href={image.credit.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-reveal pb-0.5 text-navy transition-colors hover:text-beige-deep"
                  >
                    {image.credit.photographer}
                  </a>
                  <a
                    href={image.credit.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Voir la photographie de ${image.credit.photographer} sur Unsplash`}
                    className="inline-flex shrink-0 items-center gap-1 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-charcoal/45 transition-colors hover:text-navy"
                  >
                    Source
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.6} className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        </div>
      </Reveal>
    </section>
  );
}

export default function LegalPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />

      {/* En-tête */}
      <section
        aria-labelledby="legal-title"
        className="relative overflow-hidden bg-cotton pb-12 pt-32 sm:pb-14 sm:pt-36 lg:pb-16 lg:pt-44"
      >
        <div
          aria-hidden="true"
          className="weave-lines pointer-events-none absolute right-0 top-0 h-full w-28 text-navy opacity-[0.045] sm:w-36"
        />

        <div className="shell">
          <Reveal y={12} duration={0.8}>
            <Eyebrow>{legalContent.eyebrow}</Eyebrow>
          </Reveal>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <div className="lg:col-span-7">
              <h1
                id="legal-title"
                className="type-h2 text-navy"
              >
                {legalContent.title}
              </h1>
              <p className="mt-6 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-charcoal/45">
                {legalContent.updatedLabel} — {legalContent.updated}
              </p>
            </div>
            <p className="type-lead max-w-xl text-charcoal/70 lg:col-span-5">{legalContent.intro}</p>
          </div>
        </div>
      </section>

      {/* Corps */}
      <div className="relative bg-white py-16 sm:py-20 lg:py-24">
        <div className="shell">
          {/* Sommaire mobile */}
          <nav
            aria-label="Sommaire des mentions légales"
            className="mb-12 border border-navy/10 bg-cotton p-6 lg:hidden"
          >
            <p className="type-eyebrow text-beige-deep">Sommaire</p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {legalContent.sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex items-baseline gap-3 text-[0.86rem] text-navy/80 transition-colors hover:text-navy"
                  >
                    <span className="text-[0.58rem] font-semibold tracking-[0.2em] text-beige-deep">
                      {section.number}
                    </span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
            {/* Sommaire desktop */}
            <nav
              aria-label="Sommaire des mentions légales"
              className="hidden lg:col-span-3 lg:block"
            >
              <div className="sticky top-28 border-t border-navy/12 pt-5">
                <p className="type-eyebrow text-beige-deep">Sommaire</p>
                <ul className="mt-5 space-y-3">
                  {legalContent.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-baseline gap-3 text-[0.86rem] leading-snug text-charcoal/60 transition-colors duration-300 hover:text-navy"
                      >
                        <span className="text-[0.58rem] font-semibold tracking-[0.2em] text-beige-deep">
                          {section.number}
                        </span>
                        <span className="link-reveal pb-0.5">{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="lg:col-span-8 lg:col-start-5">
              {legalContent.sections.map((section) => (
                <LegalSectionBlock key={section.id} section={section} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
