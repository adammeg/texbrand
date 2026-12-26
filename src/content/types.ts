/** Types éditoriaux partagés par les contenus français du site. */

/** Fragment de texte d'un titre. `accent` active la mise en valeur (italique Playfair coloré). */
export type TextSegment = {
  text: string;
  accent?: boolean;
};

/** Une ligne de titre = une suite de fragments. */
export type TitleLine = readonly TextSegment[];

/** Lien d'appel à l'action. */
export type CtaLink = {
  label: string;
  href: string;
};

/** Lien téléphonique (affichage + href tel:). */
export type PhoneLink = {
  display: string;
  href: string;
};

/** Élément numéroté (valeurs, engagements, domaines…). */
export type NumberedItem = {
  number: string;
  title: string;
  description: string;
};
