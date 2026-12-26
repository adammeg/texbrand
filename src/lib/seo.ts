import type { Metadata } from "next";
import { site } from "@/config/site";

type SeoInput = {
  /** Titre de la page (sans le suffixe de marque, ajouté automatiquement sauf si absoluteTitle). */
  title: string;
  description: string;
  /** Chemin canonique commençant par "/" (ex. "/a-propos"). */
  path: string;
  keywords?: readonly string[];
  /** Image de partage (chemin public). Par défaut : visuel de marque /og-image.jpg. */
  ogImage?: string;
  ogImageAlt?: string;
  /** Utiliser le titre tel quel, sans suffixe "— TEXBRAND INTERNATIONAL". */
  absoluteTitle?: boolean;
  noIndex?: boolean;
};

/**
 * Construit les métadonnées complètes d'une page : titre, description, canonique,
 * Open Graph et carte Twitter. Point unique de vérité pour le SEO on-page.
 */
export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = site.ogImage.url,
  ogImageAlt = site.ogImage.alt,
  absoluteTitle = false,
  noIndex = false,
}: SeoInput): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} — ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords ? [...keywords] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      url: path,
      siteName: site.name,
      title: socialTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Données structurées BreadcrumbList pour une page interne. */
export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}
