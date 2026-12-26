import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/layout/StructuredData";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactDetails } from "@/components/sections/contact/ContactDetails";
import { ContactClosing } from "@/components/sections/contact/ContactClosing";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez TEXBRAND INTERNATIONAL, entreprise de fabrication d'articles textiles à Mégrine, Ben Arous (Tunisie) : adresse, téléphones, mobiles, page Facebook et itinéraire.",
  path: "/contact",
  keywords: [
    "contact TEXBRAND INTERNATIONAL",
    "entreprise textile Mégrine contact",
    "adresse fabricant textile Tunisie",
    "téléphone TEXBRAND INTERNATIONAL",
  ],
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <ContactHero />
      <ContactDetails />
      <ContactClosing />
    </>
  );
}
