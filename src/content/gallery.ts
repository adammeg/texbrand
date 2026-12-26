import { images, type SiteImage } from "./images";
import type { CtaLink, TitleLine } from "./types";

/* ==========================================================================
   Page Galerie — sélection photographique éditoriale.
   Les visuels actuels sont des images d'illustration (voir images.ts et
   CLIENT_VALIDATION.md) : ils ne représentent pas les installations de
   TEXBRAND INTERNATIONAL et sont à remplacer par des photos officielles.
   ========================================================================== */

export type GalleryItem = {
  id: string;
  index: string;
  title: string;
  category: string;
  image: SiteImage;
  /** Placement dans la grille (colonnes, marges, décalages). */
  figureClassName: string;
  /** Format du cadre photographique. */
  aspectClassName: string;
  /** Bloc (mouvement) auquel appartient l'image. */
  group: 1 | 2 | 3 | 4 | 5;
};

export type GalleryContent = {
  hero: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
    meta: string;
    note: string;
  };
  items: GalleryItem[];
  closing: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
    cta: CtaLink;
  };
  lightbox: {
    dialogLabel: string;
    closeLabel: string;
    previousLabel: string;
    nextLabel: string;
    zoomHint: string;
    creditPrefix: string;
  };
};

export const galleryContent: GalleryContent = {
  hero: {
    eyebrow: "Galerie",
    titleLines: [
      [{ text: "Au cœur de notre" }],
      [{ text: "univers " }, { text: "textile.", accent: true }],
    ],
    description:
      "Matières, machines, gestes et finitions : une sélection de regards qui racontent le travail du textile.",
    meta: "Sélection — 12 visuels",
    note: "Photographies d'illustration : elles ne représentent pas nos ateliers et seront remplacées par les images officielles de l'entreprise.",
  },

  items: [
    /* ------------------------------ Bloc 1 ------------------------------ */
    {
      id: "fils-atelier",
      index: "01",
      title: "Fils tendus",
      category: "Fabrication",
      image: images.expertiseFabrication,
      figureClassName: "col-span-2 lg:col-span-7",
      aspectClassName: "aspect-[4/3] lg:aspect-[16/11]",
      group: 1,
    },
    {
      id: "geste-atelier",
      index: "02",
      title: "Geste d'atelier",
      category: "Savoir-faire",
      image: images.entrepriseAtelier,
      figureClassName: "col-span-2 sm:col-span-1 lg:col-span-5 lg:mt-24",
      aspectClassName: "aspect-[4/3] sm:aspect-[4/5]",
      group: 1,
    },
    /* ------------------------------ Bloc 2 ------------------------------ */
    {
      id: "lin-naturel",
      index: "03",
      title: "Lin naturel",
      category: "Matières",
      image: images.matiereLin,
      figureClassName: "col-span-1 lg:col-span-4",
      aspectClassName: "aspect-[3/4]",
      group: 2,
    },
    {
      id: "couture-precision",
      index: "04",
      title: "Couture de précision",
      category: "Confection",
      image: images.confectionPinstripe,
      figureClassName: "col-span-1 lg:col-span-5 lg:mt-24",
      aspectClassName: "aspect-[3/4] lg:aspect-[4/3]",
      group: 2,
    },
    {
      id: "bobines-fil",
      index: "05",
      title: "Bobines de fil",
      category: "Matières",
      image: images.filsCoton,
      figureClassName: "col-span-2 lg:col-span-3 lg:mt-10",
      aspectClassName: "aspect-[16/10] lg:aspect-[3/4]",
      group: 2,
    },
    /* ------------------------------ Bloc 3 ------------------------------ */
    {
      id: "etoffes-naturelles",
      index: "06",
      title: "Étoffes naturelles",
      category: "Matières",
      image: images.rouleauxNeutres,
      figureClassName: "col-span-1 lg:col-span-5 lg:mt-16",
      aspectClassName: "aspect-[3/4] lg:aspect-[4/5]",
      group: 3,
    },
    {
      id: "rayonnage-etoffes",
      index: "07",
      title: "Rayonnage d'étoffes",
      category: "Collections",
      image: images.rouleauxCouleurs,
      figureClassName: "col-span-1 lg:col-span-7 lg:mt-32",
      aspectClassName: "aspect-[3/4] lg:aspect-[16/11]",
      group: 3,
    },
    /* ------------------------------ Bloc 4 ------------------------------ */
    {
      id: "trame-gaze",
      index: "08",
      title: "Trame de gaze",
      category: "Textures",
      image: images.matiereMacro,
      figureClassName: "col-span-1 lg:col-span-3",
      aspectClassName: "aspect-[3/4]",
      group: 4,
    },
    {
      id: "assemblage-main",
      index: "09",
      title: "Assemblage à la main",
      category: "Confection",
      image: images.assemblageMains,
      figureClassName: "col-span-1 lg:col-span-5 lg:mt-16",
      aspectClassName: "aspect-[3/4] lg:aspect-[4/3]",
      group: 4,
    },
    {
      id: "maille-ocre",
      index: "10",
      title: "Maille ocre",
      category: "Textures",
      image: images.matiereTricot,
      figureClassName: "col-span-2 lg:col-span-4",
      aspectClassName: "aspect-[4/3] lg:aspect-[3/4]",
      group: 4,
    },
    /* ------------------------------ Bloc 5 ------------------------------ */
    {
      id: "pied-de-biche",
      index: "11",
      title: "Sous le pied-de-biche",
      category: "Fabrication",
      image: images.expertiseConfection,
      figureClassName: "col-span-2 lg:col-span-7",
      aspectClassName: "aspect-[4/3] lg:aspect-[16/10]",
      group: 5,
    },
    {
      id: "machine-atelier",
      index: "12",
      title: "Machine d'atelier",
      category: "Patrimoine",
      image: images.machineNoire,
      figureClassName: "col-span-2 lg:col-span-4 lg:col-start-9 lg:mt-20",
      aspectClassName: "aspect-[4/3] lg:aspect-[3/4]",
      group: 5,
    },
  ],

  closing: {
    eyebrow: "Contact",
    titleLines: [
      [{ text: "Envie de découvrir ce que" }],
      [{ text: "nous pouvons créer " }, { text: "ensemble ?", accent: true }],
    ],
    description:
      "Échangeons autour de votre projet textile : notre équipe vous répond et vous accompagne.",
    cta: { label: "Contactez-nous", href: "/contact" },
  },

  lightbox: {
    dialogLabel: "Visionneuse d'image",
    closeLabel: "Fermer la visionneuse",
    previousLabel: "Image précédente",
    nextLabel: "Image suivante",
    zoomHint: "Agrandir",
    creditPrefix: "Photographie d'illustration",
  },
};
