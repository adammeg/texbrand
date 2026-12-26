import { images, type SiteImage } from "./images";
import type { CtaLink, NumberedItem, TitleLine } from "./types";

/* ==========================================================================
   Page d'accueil — tous les textes sont regroupés ici pour être modifiés
   sans toucher aux composants.
   ========================================================================== */

export type HomeContent = {
  hero: {
    brand: string;
    since: string;
    titleLines: TitleLine[];
    description: string;
    primaryCta: CtaLink;
    secondaryCta: CtaLink;
    scrollLabel: string;
    locationLabel: string;
    image: SiteImage;
  };
  intro: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    description: string;
    facts: { label: string; value: string }[];
    cta: CtaLink;
    image: SiteImage;
    caption: string;
  };
  expertise: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
    link: CtaLink;
    stageLabel: string;
    items: (NumberedItem & { id: string; image: SiteImage })[];
  };
  materials: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    description: string;
    keywords: string[];
    imageMain: SiteImage;
    imageSecondary: SiteImage;
    captionMain: string;
    captionSecondary: string;
  };
  commitments: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    description: string;
    items: NumberedItem[];
  };
  gallery: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
    cta: CtaLink;
    items: {
      index: string;
      label: string;
      image: SiteImage;
      /** Placement dans la grille (colonnes, marges). */
      figureClassName: string;
      /** Format du cadre photographique. */
      aspectClassName: string;
    }[];
  };
};

export const homeContent: HomeContent = {
  /* ----------------------------- 01 — Hero ----------------------------- */
  hero: {
    brand: "TEXBRAND INTERNATIONAL",
    since: "Depuis 2017",
    titleLines: [
      [{ text: "Le textile," }],
      [{ text: "un savoir-faire." }],
      [{ text: "Une exigence.", accent: true }],
    ],
    description:
      "Spécialisée dans la fabrication d'articles textiles, TEXBRAND INTERNATIONAL met son expertise au service des projets professionnels.",
    primaryCta: { label: "Découvrir notre savoir-faire", href: "/savoir-faire" },
    secondaryCta: { label: "Contactez-nous", href: "/contact" },
    scrollLabel: "Défiler",
    locationLabel: "Mégrine · Tunisie",
    image: images.heroAtelier,
  },

  /* ------------------------ 02 — Qui sommes-nous ? ---------------------- */
  intro: {
    eyebrow: "Qui sommes-nous ?",
    number: "01",
    titleLines: [
      [{ text: "Une expertise textile" }],
      [{ text: "ancrée en " }, { text: "Tunisie.", accent: true }],
    ],
    description:
      "Fondée en 2017 et implantée à Mégrine, TEXBRAND INTERNATIONAL est une entreprise tunisienne spécialisée dans la fabrication d'articles textiles. Elle place le savoir-faire et l'attention portée aux détails au cœur de son activité.",
    facts: [
      { label: "Création", value: "2017" },
      { label: "Implantation", value: "Mégrine, Ben Arous — Tunisie" },
      { label: "Secteur", value: "Industrie et fabrication textile" },
    ],
    cta: { label: "Découvrir notre entreprise", href: "/a-propos" },
    image: images.entrepriseAtelier,
    caption: "Le geste, la matière et la précision",
  },

  /* -------------------- 03 — Nos domaines d'expertise ------------------- */
  expertise: {
    eyebrow: "Nos domaines d'expertise",
    titleLines: [
      [{ text: "Notre savoir-faire," }],
      [{ text: "au cœur de chaque " }, { text: "réalisation.", accent: true }],
    ],
    description:
      "De la matière au produit fini, chaque étape mobilise méthode, attention et maîtrise du détail.",
    link: { label: "Explorer notre savoir-faire", href: "/savoir-faire" },
    stageLabel: "Expertise",
    items: [
      {
        id: "fabrication-textile",
        number: "01",
        title: "Fabrication textile",
        description:
          "La fabrication d'articles textiles, pensée comme un travail complet où la matière, la structure et l'usage guident chaque décision.",
        image: images.expertiseFabrication,
      },
      {
        id: "confection-assemblage",
        number: "02",
        title: "Confection et assemblage",
        description:
          "L'assemblage des pièces et la confection des articles, avec le souci d'une exécution nette, solide et régulière.",
        image: images.expertiseConfection,
      },
      {
        id: "travail-matieres",
        number: "03",
        title: "Travail des matières textiles",
        description:
          "La connaissance des matières et de leur comportement, pour tirer le meilleur de chaque texture et de chaque tombé.",
        image: images.expertiseMatieres,
      },
      {
        id: "finition-controle",
        number: "04",
        title: "Finition et contrôle qualité",
        description:
          "Les dernières étapes qui font la différence : finitions soignées, vérification du rendu et attention portée aux détails.",
        image: images.expertiseControle,
      },
    ],
  },

  /* ------------------------- 04 — Les matières -------------------------- */
  materials: {
    eyebrow: "La matière, notre point de départ",
    number: "03",
    titleLines: [
      [{ text: "La précision se retrouve" }],
      [{ text: "dans chaque " }, { text: "détail.", accent: true }],
    ],
    description:
      "Chaque textile possède sa texture, sa densité et son comportement. Notre approche consiste à écouter la matière pour révéler ce qu'elle a de plus juste : un tombé, une main, une tenue.",
    keywords: ["Toucher", "Tombé", "Tension", "Grain"],
    imageMain: images.matiereMacro,
    imageSecondary: images.matiereLin,
    captionMain: "Trame textile — gros plan",
    captionSecondary: "Lin — texture naturelle",
  },

  /* ------------------------- 05 — Nos engagements ----------------------- */
  commitments: {
    eyebrow: "Nos engagements",
    number: "04",
    titleLines: [
      [{ text: "Ce qui guide" }],
      [{ text: "chacun de nos " }, { text: "gestes.", accent: true }],
    ],
    description:
      "Des principes simples, appliqués avec constance à chaque étape de notre travail.",
    items: [
      {
        number: "01",
        title: "Qualité",
        description:
          "Une attention constante portée à la matière, aux finitions et au rendu final.",
      },
      {
        number: "02",
        title: "Rigueur",
        description:
          "Des méthodes de travail structurées, à chaque étape de la fabrication.",
      },
      {
        number: "03",
        title: "Savoir-faire",
        description:
          "Une compétence technique nourrie par l'expérience et le souci du travail bien fait.",
      },
      {
        number: "04",
        title: "Engagement",
        description:
          "Une relation de confiance et un suivi attentif de chaque projet.",
      },
    ],
  },

  /* ---------------------- 06 — Galerie (aperçu) ------------------------- */
  gallery: {
    eyebrow: "Notre univers en images",
    titleLines: [
      [{ text: "Le geste, la matière," }],
      [{ text: "le " }, { text: "fil.", accent: true }],
    ],
    description:
      "Quelques fragments de notre univers textile : matières, machines, gestes et finitions.",
    cta: { label: "Découvrir notre univers", href: "/galerie" },
    items: [
      {
        index: "01",
        label: "Étoffes",
        image: images.rouleauxNeutres,
        figureClassName: "col-span-2 lg:col-span-5 lg:col-start-1",
        aspectClassName: "aspect-[4/3] lg:aspect-[4/5]",
      },
      {
        index: "02",
        label: "Armure",
        image: images.matiereTissage,
        figureClassName: "col-span-1 lg:col-span-3 lg:col-start-7 lg:mt-20",
        aspectClassName: "aspect-[3/4] lg:aspect-[4/3]",
      },
      {
        index: "03",
        label: "Fils",
        image: images.filsCoton,
        figureClassName: "col-span-1 lg:col-span-3 lg:col-start-10 lg:mt-40",
        aspectClassName: "aspect-[3/4]",
      },
      {
        index: "04",
        label: "Machine",
        image: images.machineNoire,
        figureClassName: "col-span-1 lg:col-span-4 lg:col-start-2",
        aspectClassName: "aspect-[4/3]",
      },
      {
        index: "05",
        label: "Finitions",
        image: images.finitionStock,
        figureClassName: "col-span-1 lg:col-span-4 lg:col-start-7 lg:mt-10",
        aspectClassName: "aspect-[3/4] lg:aspect-[4/5]",
      },
      {
        index: "06",
        label: "Maille",
        image: images.matiereTricot,
        figureClassName: "col-span-2 lg:col-span-2 lg:col-start-11 lg:mt-32",
        aspectClassName: "aspect-[4/3] lg:aspect-[2/3]",
      },
    ],
  },
};
