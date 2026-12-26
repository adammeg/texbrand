import { images, type SiteImage } from "./images";
import type { CtaLink, NumberedItem, TitleLine } from "./types";

/* ==========================================================================
   Page À propos — contenus éditoriaux (texte de présentation, histoire,
   activité, philosophie, mission, valeurs, implantation).
   Les éléments proposés sont signalés dans CLIENT_VALIDATION.md.
   ========================================================================== */

export type AboutContent = {
  hero: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
    meta: { founded: string; location: string };
    image: SiteImage;
    scrollLabel: string;
  };
  story: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    paragraphs: string[];
    markers: { value: string; label: string }[];
    image: SiteImage;
    caption: string;
  };
  activity: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    description: string;
    items: (NumberedItem & { id: string })[];
    linkLabel: string;
    image: SiteImage;
    caption: string;
  };
  philosophy: {
    eyebrow: string;
    number: string;
    quoteLines: TitleLine[];
    paragraph: string;
    signature: string;
    image: SiteImage;
    caption: string;
  };
  mission: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    description: string;
    valuesLabel: string;
    values: NumberedItem[];
  };
  location: {
    eyebrow: string;
    number: string;
    titleLines: TitleLine[];
    paragraphs: string[];
    cta: CtaLink;
    image: SiteImage;
    caption: string;
  };
};

export const aboutContent: AboutContent = {
  hero: {
    eyebrow: "À propos",
    titleLines: [
      [{ text: "Une entreprise." }],
      [{ text: "Un savoir-faire." }],
      [{ text: "Une " }, { text: "vision.", accent: true }],
    ],
    description:
      "Établie à Mégrine, en Tunisie, TEXBRAND INTERNATIONAL consacre son activité à la fabrication d'articles textiles et fait du travail bien fait sa marque de fabrique.",
    meta: { founded: "Depuis 2017", location: "Mégrine, Ben Arous — Tunisie" },
    image: images.aproposHero,
    scrollLabel: "Découvrir",
  },

  /* 01 — Histoire */
  story: {
    eyebrow: "Notre histoire",
    number: "01",
    titleLines: [
      [{ text: "Née à Mégrine," }],
      [{ text: "tournée vers " }, { text: "l'exigence.", accent: true }],
    ],
    paragraphs: [
      "TEXBRAND INTERNATIONAL voit le jour en 2017 à Mégrine, au sein du gouvernorat de Ben Arous. Dès l'origine, l'entreprise choisit de concentrer son activité sur un métier exigeant : la fabrication d'articles textiles.",
      "Depuis, elle construit son développement sur des bases simples et solides : la maîtrise du geste, la connaissance des matières et le souci constant de la qualité.",
    ],
    markers: [
      {
        value: "2017",
        label: "Création de TEXBRAND INTERNATIONAL à Mégrine, Ben Arous.",
      },
      {
        value: "Aujourd'hui",
        label:
          "Une activité dédiée à la fabrication d'articles textiles, ancrée en Tunisie.",
      },
    ],
    image: images.aproposHistoire,
    caption: "Métier à tisser — détail de la trame",
  },

  /* 02 — Activité */
  activity: {
    eyebrow: "Notre activité",
    number: "02",
    titleLines: [
      [{ text: "L'industrie textile," }],
      [{ text: "au " }, { text: "quotidien.", accent: true }],
    ],
    description:
      "De la préparation de la matière jusqu'aux finitions, notre activité s'organise autour de quatre grands axes complémentaires.",
    items: [
      {
        id: "fabrication-textile",
        number: "01",
        title: "Fabrication textile",
        description:
          "La fabrication d'articles textiles pour des projets professionnels, avec une attention particulière portée à la structure et à la tenue de chaque pièce.",
      },
      {
        id: "confection-assemblage",
        number: "02",
        title: "Confection et assemblage",
        description:
          "La confection et l'assemblage des différents éléments qui composent l'article, dans le respect du rendu attendu.",
      },
      {
        id: "travail-matieres",
        number: "03",
        title: "Travail des matières textiles",
        description:
          "Le travail des étoffes et des matières textiles, guidé par la connaissance de leur comportement et de leurs propriétés.",
      },
      {
        id: "finition-controle",
        number: "04",
        title: "Finition et contrôle qualité",
        description:
          "Les finitions et le contrôle de la qualité, pour livrer un article propre, net et conforme aux attentes du projet.",
      },
    ],
    linkLabel: "Voir le détail de nos expertises",
    image: images.aproposActivite,
    caption: "Vue d'atelier — alignement des machines",
  },

  /* 03 — Philosophie */
  philosophy: {
    eyebrow: "Notre philosophie",
    number: "03",
    quoteLines: [
      [{ text: "« Le savoir-faire ne se voit pas" }],
      [{ text: "toujours. Il se ressent" }],
      [{ text: "dans chaque " }, { text: "détail. »", accent: true }],
    ],
    paragraph:
      "Chez TEXBRAND INTERNATIONAL, la qualité d'un article se joue dans les gestes les plus discrets : la régularité d'une couture, la tenue d'une matière, la propreté d'une finition. C'est cette exigence du détail qui guide notre approche de la fabrication.",
    signature: "TEXBRAND INTERNATIONAL",
    image: images.machineNoire,
    caption: "Machine à coudre — pièce d'atelier",
  },

  /* 04 — Mission & valeurs */
  mission: {
    eyebrow: "Notre mission",
    number: "04",
    titleLines: [
      [{ text: "Mettre l'expertise textile au" }],
      [{ text: "service des projets " }, { text: "professionnels.", accent: true }],
    ],
    description:
      "Notre mission est de fabriquer des articles textiles qui répondent aux attentes de nos partenaires, en alliant maîtrise technique, conscience du détail et fiabilité.",
    valuesLabel: "Nos valeurs",
    values: [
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

  /* 05 — Implantation */
  location: {
    eyebrow: "Notre implantation",
    number: "05",
    titleLines: [
      [{ text: "Ancrés à Mégrine," }],
      [{ text: "au cœur du " }, { text: "Grand Tunis.", accent: true }],
    ],
    paragraphs: [
      "Située à Mégrine Riadh, dans le gouvernorat de Ben Arous, TEXBRAND INTERNATIONAL est implantée au sud de Tunis, en Tunisie.",
      "Cette implantation place l'entreprise au plus près de ses partenaires et de son environnement textile. Une adresse unique, un interlocuteur proche : découvrez comment nous rejoindre.",
    ],
    cta: { label: "Nous rendre visite", href: "/contact" },
    image: images.matiereTissage,
    caption: "Armure de tissage — détail",
  },
};
