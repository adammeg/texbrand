import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/layout/StructuredData";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { Story } from "@/components/sections/about/Story";
import { Activity } from "@/components/sections/about/Activity";
import { Philosophy } from "@/components/sections/about/Philosophy";
import { Mission } from "@/components/sections/about/Mission";
import { Location } from "@/components/sections/about/Location";
import { ContactCta } from "@/components/sections/ContactCta";

export const metadata: Metadata = buildMetadata({
  title: "À propos",
  description:
    "Fondée en 2017 à Mégrine, Ben Arous, TEXBRAND INTERNATIONAL est une entreprise tunisienne spécialisée dans la fabrication d'articles textiles : histoire, activité, philosophie, mission et implantation.",
  path: "/a-propos",
  keywords: [
    "TEXBRAND INTERNATIONAL",
    "entreprise textile Mégrine",
    "société textile Tunisie",
    "fabrication articles textiles Ben Arous",
    "histoire entreprise textile tunisienne",
  ],
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "À propos", path: "/a-propos" },
]);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <AboutHero />
      <Story />
      <Activity />
      <Philosophy />
      <Mission />
      <Location />
      <ContactCta index="06" label="Contact" titleId="about-cta-title" />
    </>
  );
}
