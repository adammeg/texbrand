import { images, type SiteImage } from "./images";
import type { TitleLine } from "./types";

/* ==========================================================================
   Page Contact — aucune adresse e-mail ni horaire n'a été communiqué :
   ces champs restent volontairement absents (voir CLIENT_VALIDATION.md).
   ========================================================================== */

export type ContactContent = {
  hero: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
  };
  info: {
    addressTitle: string;
    directionsLabel: string;
    landlineTitle: string;
    mobileTitle: string;
    socialTitle: string;
    socialCta: string;
    note: string;
    mapTitle: string;
    mapEyebrow: string;
    mapOpenLabel: string;
  };
  closing: {
    titleLines: TitleLine[];
    image: SiteImage;
  };
};

export const contactContent: ContactContent = {
  hero: {
    eyebrow: "Contact",
    titleLines: [
      [{ text: "Parlons de votre" }],
      [{ text: "projet.", accent: true }],
    ],
    description:
      "Vous avez une question, un besoin ou un projet textile ? Notre équipe est à votre écoute pour échanger et vous orienter.",
  },
  info: {
    addressTitle: "Adresse",
    directionsLabel: "Itinéraire",
    landlineTitle: "Téléphone",
    mobileTitle: "Mobile",
    socialTitle: "Réseaux",
    socialCta: "Suivre TEXBRAND INTERNATIONAL",
    note: "Pour toute demande, contactez-nous par téléphone ou via notre page Facebook.",
    mapTitle: "Localisation de TEXBRAND INTERNATIONAL sur Google Maps",
    mapEyebrow: "Nous trouver",
    mapOpenLabel: "Ouvrir dans Google Maps",
  },
  closing: {
    titleLines: [
      [{ text: "Le textile, un savoir-faire." }],
      [{ text: "Une " }, { text: "exigence.", accent: true }],
    ],
    image: images.matiereMacro,
  },
};
