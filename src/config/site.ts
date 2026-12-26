/**
 * Paramètres globaux du site : URL publique, référencement par défaut, identité de marque.
 * L'URL de production se définit dans la variable d'environnement NEXT_PUBLIC_SITE_URL
 * (voir .env.example) avant le déploiement.
 */
const rawUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.texbrand-international.tn";

export const site = {
  url: rawUrl.replace(/\/+$/, ""),
  locale: "fr_FR",
  language: "fr",
  name: "TEXBRAND INTERNATIONAL",
  defaultTitle: "TEXBRAND INTERNATIONAL — Fabrication d'articles textiles en Tunisie",
  titleTemplate: "%s — TEXBRAND INTERNATIONAL",
  description:
    "Entreprise textile tunisienne fondée en 2017 à Mégrine, Ben Arous, TEXBRAND INTERNATIONAL est spécialisée dans la fabrication d'articles textiles : confection, assemblage, travail des matières, finition et contrôle qualité.",
  keywords: [
    "fabrication textile Tunisie",
    "industrie textile Tunisie",
    "entreprise textile Tunisie",
    "fabricant textile Mégrine",
    "fabrication articles textiles Ben Arous",
    "TEXBRAND INTERNATIONAL",
    "confection textile Tunisie",
    "savoir-faire textile",
  ],
  ogImage: {
    url: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "TEXBRAND INTERNATIONAL — Le textile, un savoir-faire. Une exigence.",
  },
  /** Concepteur du site (lien discret demandé au pied de page). */
  designer: {
    name: "Dynamis Solution",
    url: "https://dynamissolution.tn",
  },
} as const;
