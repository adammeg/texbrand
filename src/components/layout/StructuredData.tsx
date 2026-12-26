import { allPhones, company } from "@/config/company";
import { site } from "@/config/site";

/** Injecte un bloc JSON-LD en échappant les caractères sensibles. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Données structurées globales (schema.org) :
 * Organization (identité, adresse, téléphones, réseau social) + WebSite.
 * Aucune donnée non vérifiée n'est déclarée (pas d'effectif, de certificat,
 * de chiffre d'affaires ni de zone d'export).
 */
export function StructuredData() {
  const organizationId = `${site.url}/#organization`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": organizationId,
            name: company.name,
            alternateName: company.shortName,
            url: `${site.url}/`,
            logo: `${site.url}/icon.svg`,
            image: `${site.url}${site.ogImage.url}`,
            description: site.description,
            foundingDate: String(company.foundedYear),
            slogan: "Le textile, un savoir-faire. Une exigence.",
            address: {
              "@type": "PostalAddress",
              streetAddress: company.address.street,
              addressLocality: `${company.address.area}, ${company.address.city}`,
              addressRegion: company.address.governorate,
              addressCountry: "TN",
            },
            telephone: allPhones.map((phone) => phone.display),
            sameAs: [company.social.facebook.url],
            knowsAbout: [
              "Fabrication textile",
              "Industrie textile",
              "Confection et assemblage",
              "Travail des matières textiles",
              "Finition et contrôle qualité",
            ],
            areaServed: {
              "@type": "Country",
              name: "Tunisie",
            },
            contactPoint: {
              "@type": "ContactPoint",
              telephone: allPhones.map((phone) => phone.display),
              contactType: "service client",
              availableLanguage: ["fr"],
            },
          },
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: `${site.url}/`,
            name: company.name,
            inLanguage: "fr-FR",
            publisher: { "@id": organizationId },
          },
        ],
      }}
    />
  );
}
