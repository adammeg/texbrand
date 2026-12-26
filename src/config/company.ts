/**
 * Informations officielles de l'entreprise.
 * Toutes les données de contact sont centralisées ici : un seul fichier à modifier
 * pour mettre à jour l'adresse, les téléphones ou les réseaux sociaux sur tout le site.
 */
export type Phone = {
  display: string;
  href: string;
};

export const company = {
  name: "TEXBRAND INTERNATIONAL",
  shortName: "TEXBRAND",
  baseline: "Fabrication d'articles textiles",
  sector: "Industrie et fabrication textile",
  foundedYear: 2017,
  address: {
    street: "1 bis, rue de la Tannerie",
    area: "Mégrine Riadh",
    city: "Mégrine",
    governorate: "Ben Arous",
    country: "Tunisie",
    /** Adresse complète sur une seule ligne (pied de page, mentions légales, JSON-LD). */
    full: "1 bis, rue de la Tannerie, Mégrine Riadh, Mégrine, Ben Arous, Tunisie",
    /** Format court pour les accroches éditoriales. */
    short: "Mégrine Riadh, Ben Arous — Tunisie",
    /** Libellé de localisation géographique (Mégrine est une ville du sud de Tunis). */
    region: "Mégrine, Ben Arous — Tunisie",
  },
  phones: {
    landlines: [
      { display: "+216 31 533 522", href: "tel:+21631533522" },
      { display: "+216 32 523 116", href: "tel:+21632523116" },
    ] satisfies Phone[],
    mobiles: [
      { display: "+216 52 552 194", href: "tel:+21652552194" },
      { display: "+216 27 282 969", href: "tel:+21627282969" },
    ] satisfies Phone[],
  },
  social: {
    facebook: {
      label: "Facebook",
      handle: "Texbrand.International",
      url: "https://www.facebook.com/Texbrand.International/",
    },
  },
  /**
   * Adresse e-mail : non communiquée par le client.
   * Laisser vide tant qu'elle n'est pas confirmée (ne rien inventer).
   */
  email: null as string | null,
  /** Aucun horaire d'ouverture n'a été communiqué : laisser vide. */
  openingHours: null as string | null,
} as const;

export const allPhones: Phone[] = [...company.phones.landlines, ...company.phones.mobiles];

const MAPS_QUERY = encodeURIComponent(company.address.full);

/** URL Google Maps affichant le repère de l'entreprise (iframe sans clé API). */
export function getMapsEmbedUrl(): string {
  return `https://www.google.com/maps?q=${MAPS_QUERY}&output=embed&hl=fr&z=16`;
}

/** URL d'itinéraire Google Maps vers l'entreprise. */
export function getDirectionsUrl(): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
}

/** URL de recherche Google Maps (ouvrir le lieu dans l'application ou le navigateur). */
export function getMapsPlaceUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
}
