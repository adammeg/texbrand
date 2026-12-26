import type { CtaLink, TitleLine } from "./types";

/** Contenus partagés entre plusieurs pages (CTA de fin de page, pied de page). */

export const contactCtaContent = {
  eyebrow: "Contact",
  titleLines: [
    [{ text: "Construisons " }, { text: "ensemble", accent: true }],
    [{ text: "vos projets textiles." }],
  ] satisfies TitleLine[],
  description: "Découvrez notre expertise et échangez avec notre équipe.",
  cta: { label: "Contactez-nous", href: "/contact" } satisfies CtaLink,
};

export const footerContent = {
  description:
    "Entreprise tunisienne fondée en 2017 à Mégrine, TEXBRAND INTERNATIONAL est spécialisée dans la fabrication d'articles textiles.",
  signature: "Le textile, un savoir-faire. Une exigence.",
  navigationLabel: "Navigation",
  addressLabel: "Adresse",
  phoneLabel: "Téléphone",
  mobileLabel: "Mobile",
  socialLabel: "Suivez-nous",
  legalLabel: "Mentions légales",
  rights: "Tous droits réservés.",
  creditPrefix: "Site réalisé par",
  /** Mention affichée tant que les visuels d'illustration n'ont pas été remplacés. */
  imageNotice: "Visuels d'illustration",
};
