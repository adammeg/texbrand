import type { Metadata } from "next";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/layout/StructuredData";
import { GalleryHero } from "@/components/sections/gallery/GalleryHero";
import { GalleryGrid } from "@/components/sections/gallery/GalleryGrid";
import { GalleryClosing } from "@/components/sections/gallery/GalleryClosing";

export const metadata: Metadata = buildMetadata({
  title: "Galerie",
  description:
    "Matières, machines, gestes et finitions : découvrez l'univers textile de TEXBRAND INTERNATIONAL en images. Une sélection photographique éditoriale proposée par l'entreprise de fabrication textile à Mégrine, Tunisie.",
  path: "/galerie",
  keywords: [
    "galerie textile",
    "photos industrie textile",
    "matières textiles",
    "savoir-faire textile Tunisie",
    "TEXBRAND INTERNATIONAL galerie",
  ],
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "Accueil", path: "/" },
  { name: "Galerie", path: "/galerie" },
]);

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} />
      <GalleryHero />
      <GalleryGrid />
      <GalleryClosing />
    </>
  );
}
