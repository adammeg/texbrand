/* ==========================================================================
   Mentions légales — contenu à faire valider par le client.
   Les informations non communiquées (hébergeur, immatriculation, e-mail)
   sont rédigées de manière neutre et signalées dans CLIENT_VALIDATION.md.
   ========================================================================== */

export type LegalSection = {
  id: string;
  number: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
};

export const legalContent = {
  eyebrow: "Informations légales",
  title: "Mentions légales",
  updatedLabel: "Dernière mise à jour",
  updated: "Décembre 2026",
  intro:
    "Conformément aux usages et aux obligations applicables aux sites internet professionnels, les informations suivantes précisent l'identité de l'éditeur du présent site et les conditions de son utilisation.",
  sections: [
    {
      id: "editeur",
      number: "01",
      title: "Éditeur du site",
      paragraphs: [
        "Le présent site est édité par TEXBRAND INTERNATIONAL, entreprise tunisienne spécialisée dans la fabrication d'articles textiles, fondée en 2017.",
        "Siège : 1 bis, rue de la Tannerie, Mégrine Riadh, Mégrine, Ben Arous, Tunisie.",
        "Téléphone : +216 31 533 522 — +216 32 523 116. Mobile : +216 52 552 194 — +216 27 282 969.",
      ],
    },
    {
      id: "publication",
      number: "02",
      title: "Responsable de la publication",
      paragraphs: [
        "Le responsable de la publication est la direction de TEXBRAND INTERNATIONAL.",
        "Les informations d'immatriculation légale (registre de commerce, matricule fiscal, capital social) seront précisées par la société lors de la mise en ligne définitive.",
      ],
    },
    {
      id: "hebergement",
      number: "03",
      title: "Hébergement",
      paragraphs: [
        "Les coordonnées de l'hébergeur du site (dénomination, adresse et numéro de téléphone) seront ajoutées sur cette page dès leur communication par le client.",
      ],
    },
    {
      id: "propriete-intellectuelle",
      number: "04",
      title: "Propriété intellectuelle",
      paragraphs: [
        "L'ensemble des éléments composant ce site (structure, textes, identité visuelle, logos, phototypes et visuels) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation, adaptation ou exploitation, totale ou partielle, sans autorisation écrite préalable de TEXBRAND INTERNATIONAL est interdite.",
        "Les photographies présentées sont des visuels d'illustration (voir la rubrique Crédits) et ne constituent pas des représentations contractuelles des installations de l'entreprise.",
      ],
    },
    {
      id: "donnees-personnelles",
      number: "05",
      title: "Données personnelles",
      paragraphs: [
        "Ce site est un site de présentation : il ne comporte ni formulaire de contact, ni espace client, ni système de paiement, et ne collecte aucune donnée personnelle à l'inscription.",
        "Les liens vers des services tiers (Google Maps, Facebook) peuvent transmettre des données techniques à ces services lorsque vous les consultez, selon leurs propres politiques de confidentialité.",
      ],
    },
    {
      id: "liens-externes",
      number: "06",
      title: "Liens externes",
      paragraphs: [
        "Les liens vers des sites tiers (Google Maps, Facebook notamment) sont fournis pour faciliter l'accès à l'information. TEXBRAND INTERNATIONAL n'exerce aucun contrôle sur ces contenus et décline toute responsabilité quant à leur disponibilité ou à leur contenu.",
      ],
    },
    {
      id: "droit-applicable",
      number: "07",
      title: "Droit applicable",
      paragraphs: [
        "Le présent site et ses mentions légales sont soumis au droit tunisien. En cas de litige, et à défaut de résolution amiable, les juridictions compétentes seront celles du ressort de Tunis.",
      ],
    },
    {
      id: "credits",
      number: "08",
      title: "Crédits",
      paragraphs: [
        "Conception et réalisation du site : Dynamis Solution (dynamissolution.tn).",
        "Photographies d'illustration : Unsplash — crédits complets ci-dessous. Polices : Playfair Display et Manrope (Google Fonts, licence SIL Open Font License).",
      ],
    },
  ] as LegalSection[],
};
