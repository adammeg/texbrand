import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/config/site";
import { JsonLd } from "@/components/layout/StructuredData";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { CompanyIntro } from "@/components/sections/home/CompanyIntro";
import { ExpertiseShowcase } from "@/components/sections/home/ExpertiseShowcase";
import { MaterialsShowcase } from "@/components/sections/home/MaterialsShowcase";
import { Commitments } from "@/components/sections/home/Commitments";
import { GalleryPreview } from "@/components/sections/home/GalleryPreview";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = buildMetadata({
  title: "TEXBRAND INTERNATIONAL — Fabrication d'articles textiles en Tunisie",
  absoluteTitle: true,
  description:
    "Entreprise textile tunisienne fondée en 2017 à Mégrine, Ben Arous, TEXBRAND INTERNATIONAL fabrique des articles textiles : confection, assemblage, finition et contrôle qualité.",
  path: "/",
  keywords: [...site.keywords],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${site.url}/#webpage`,
          url: `${site.url}/`,
          name: "TEXBRAND INTERNATIONAL — Fabrication d'articles textiles en Tunisie",
          description:
            "Entreprise textile tunisienne fondée en 2017 à Mégrine, Ben Arous, spécialisée dans la fabrication d'articles textiles.",
          inLanguage: "fr-FR",
          isPartOf: { "@id": `${site.url}/#website` },
          about: { "@id": `${site.url}/#organization` },
          primaryImageOfPage: `${site.url}${site.ogImage.url}`,
        }}
      />
      <HomeHero />
      <CompanyIntro />
      <ExpertiseShowcase />
      <MaterialsShowcase />
      <Commitments />
      <GalleryPreview />
      <ContactCta index="06" label="Contact" titleId="home-cta-title" />
    </>
  );
}
