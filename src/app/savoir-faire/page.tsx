import type { Metadata } from "next";
import { Fragment } from "react";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/layout/StructuredData";
import { expertiseContent } from "@/content/expertise";
import { ExpertiseHero } from "@/components/sections/expertise/ExpertiseHero";
import { ExpertiseIndex } from "@/components/sections/expertise/ExpertiseIndex";
import { ExpertiseChapter } from "@/components/sections/expertise/ExpertiseChapter";
import { PhotographicBreak } from "@/components/sections/expertise/PhotographicBreak";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = buildMetadata({
  title: "Notre savoir-faire",
  description:
    "Fabrication textile, confection, assemblage, travail des matières, finition et contrôle qualité : découvrez les six domaines de savoir-faire de TEXBRAND INTERNATIONAL, à Mégrine, en Tunisie.",
  path: "/savoir-faire",
  keywords: [
    "savoir-faire textile",
    "fabrication textile Tunisie",
    "confection textile Tunisie",
    "assemblage textile",
    "travail des matières textiles",
    "finition textile",
    "contrôle qualité textile",
  ],
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Notre savoir-faire", path: "/savoir-faire" },
]);

/** Associe chaque chapitre à la respiration photographique qui le suit. */
const BREAKS_AFTER = new Map(expertiseContent.breaks.map((entry) => [entry.afterChapter, entry.break]));

export default function ExpertisePage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <ExpertiseHero />
      <ExpertiseIndex />

      {expertiseContent.chapters.map((chapter, index) => {
        const breakAfter = BREAKS_AFTER.get(index + 1);
        return (
          <Fragment key={chapter.id}>
            <ExpertiseChapter chapter={chapter} index={index} />
            {breakAfter && <PhotographicBreak item={breakAfter} />}
          </Fragment>
        );
      })}

      <ContactCta index="07" label="Contact" titleId="expertise-cta-title" />
    </>
  );
}
