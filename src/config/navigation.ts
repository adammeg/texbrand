export type NavItem = {
  label: string;
  href: string;
};

/** Navigation principale (barre de navigation et menu mobile). */
export const mainNav: readonly NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Notre savoir-faire", href: "/savoir-faire" },
  { label: "Galerie", href: "/galerie" },
  { label: "Contact", href: "/contact" },
];

/** Liens du pied de page : navigation complète + mentions légales. */
export const footerNav: readonly NavItem[] = [
  ...mainNav,
  { label: "Mentions légales", href: "/mentions-legales" },
];

export const navCta: NavItem = { label: "Contactez-nous", href: "/contact" };
