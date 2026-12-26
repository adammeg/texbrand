import { images, type SiteImage } from "./images";
import type { TitleLine } from "./types";

/* ==========================================================================
   Page Notre savoir-faire — parcours éditorial en six chapitres.
   IMPORTANT : seules les activités confirmées par le client doivent être publiées.
   Les six domaines ci-dessous sont proposés et soumis à validation
   (voir CLIENT_VALIDATION.md).
   ========================================================================== */

export type ExpertiseChapter = {
  /** Ancre URL (#id). */
  id: string;
  number: string;
  kicker: string;
  title: string;
  lead: string;
  paragraphs: string[];
  details: { label: string; value: string }[];
  image: SiteImage;
  caption: string;
  /** Alterne la position image / texte sur desktop. */
  reverse: boolean;
};

export type PhotographicBreak = {
  image: SiteImage;
  lines: TitleLine[];
  caption: string;
  position?: string;
};

export type ExpertiseContent = {
  hero: {
    eyebrow: string;
    titleLines: TitleLine[];
    description: string;
    meta: string[];
    image: SiteImage;
    scrollLabel: string;
  };
  index: {
    eyebrow: string;
    title: string;
    description: string;
    items: { id: string; number: string; title: string }[];
  };
  chapters: ExpertiseChapter[];
  breaks: {
    afterChapter: number;
    break: PhotographicBreak;
  }[];
};

export const expertiseContent: ExpertiseContent = {
  hero: {
    eyebrow: "Notre savoir-faire",
    titleLines: [
      [{ text: "L'expertise textile" }],
      [{ text: "dans chaque " }, { text: "détail.", accent: true }],
    ],
    description:
      "De la matière à l'article fini, TEXBRAND INTERNATIONAL met sa maîtrise du textile au service de projets professionnels.",
    meta: ["Mégrine, Ben Arous — Tunisie", "Depuis 2017"],
    image: images.expertiseFabrication,
    scrollLabel: "Explorer",
  },

  index: {
    eyebrow: "Parcours",
    title: "Six domaines, une même exigence.",
    description:
      "Parcourez les étapes qui structurent notre travail, du choix de la matière jusqu'au contrôle final.",
    items: [
      { id: "fabrication-textile", number: "01", title: "Fabrication textile" },
      { id: "confection", number: "02", title: "Confection" },
      { id: "assemblage", number: "03", title: "Assemblage" },
      { id: "travail-matieres", number: "04", title: "Travail des matières" },
      { id: "finition", number: "05", title: "Finition" },
      { id: "controle-qualite", number: "06", title: "Contrôle qualité" },
    ],
  },

  chapters: [
    {
      id: "fabrication-textile",
      number: "01",
      kicker: "Structure & réalisation",
      title: "Fabrication textile",
      lead: "Donner forme à un article textile, c'est orchestrer une succession de gestes précis, où chaque étape conditionne la suivante.",
      paragraphs: [
        "La fabrication textile consiste à transformer une matière en un article fini, en tenant compte de sa destination, de son usage et du rendu attendu. Chaque projet est abordé avec méthode, depuis la compréhension du besoin jusqu'à la réalisation.",
        "Tout au long du processus, l'attention reste portée sur la constance du résultat : une fabrication maîtrisée, propre et fidèle à ce qui a été envisagé.",
      ],
      details: [
        {
          label: "Approche",
          value: "Une fabrication organisée autour des attentes du projet.",
        },
        {
          label: "Attention",
          value: "Régularité du rendu, tenue de la matière et qualité des finitions.",
        },
      ],
      image: images.aproposHero,
      caption: "Production textile — rouleaux et machines",
      reverse: false,
    },
    {
      id: "confection",
      number: "02",
      kicker: "Couture & précision",
      title: "Confection",
      lead: "La confection transforme des éléments séparés en un article cohérent, solide et fidèle au rendu attendu.",
      paragraphs: [
        "Assembler des pièces textiles demande de la précision et une bonne lecture du montage. Chaque couture, chaque liaison et chaque finition intermédiaire participe à la tenue d'ensemble de l'article.",
        "Nous portons une attention particulière à la régularité de l'exécution : des lignes nettes, des assemblages solides et un rendu maîtrisé, du premier au dernier passage.",
      ],
      details: [
        {
          label: "Gestes clés",
          value: "Assemblage, couture, montage des éléments et finitions intermédiaires.",
        },
        {
          label: "Objectif",
          value: "Un article cohérent, résistant et fidèle au rendu attendu.",
        },
      ],
      image: images.confectionPinstripe,
      caption: "Confection — couture sur machine industrielle",
      reverse: true,
    },
    {
      id: "assemblage",
      number: "03",
      kicker: "Jeux des pièces & tenue",
      title: "Assemblage",
      lead: "L'assemblage consiste à réunir plusieurs éléments textiles pour former un ensemble à la fois cohérent, solide et esthétique.",
      paragraphs: [
        "Qu'il s'agisse de réunir des panneaux, des doublures ou des éléments de finition, chaque liaison doit être pensée en fonction de l'usage final et du comportement des matières assemblées.",
        "Notre travail consiste à trouver le juste équilibre entre tenue, souplesse et netteté du rendu, en accordant à chaque détail l'attention qu'il mérite.",
      ],
      details: [
        {
          label: "Points d'attention",
          value: "Alignement des pièces, solidité des liaisons et tenue des volumes.",
        },
        {
          label: "Résultat",
          value: "Un ensemble homogène, pensé pour durer.",
        },
      ],
      image: images.assemblageMains,
      caption: "Assemblage — guidage du tissu sous le pied-de-biche",
      reverse: false,
    },
    {
      id: "travail-matieres",
      number: "04",
      kicker: "Texture & comportement",
      title: "Travail des matières",
      lead: "Chaque matière a ses propriétés : densité, souplesse, tombé, réaction à la coupe et à la couture. Les connaître est la première condition du travail bien fait.",
      paragraphs: [
        "Le travail des matières textiles demande d'observer, de comprendre et de respecter ce que chaque étoffe permet. La même opération ne s'applique pas de la même manière à une maille souple, à un tissu épais ou à une toile plus structurée.",
        "Cette connaissance fine des matières permet d'adapter les gestes, de préserver l'aspect du textile et d'obtenir un rendu propre et durable.",
      ],
      details: [
        {
          label: "Savoir-faire",
          value: "Lecture de la matière, adaptation des gestes et respect de l'étoffe.",
        },
        {
          label: "Résultat",
          value: "Un textile préservé, dont le tombé et l'aspect sont valorisés.",
        },
      ],
      image: images.matiereTricot,
      caption: "Matière textile — maille tricotée en gros plan",
      reverse: true,
    },
    {
      id: "finition",
      number: "05",
      kicker: "Propreté & rendu",
      title: "Finition",
      lead: "La finition est l'étape où l'article révèle sa qualité : lignes nettes, bords soignés, détail maîtrisé.",
      paragraphs: [
        "Après l'assemblage, chaque article passe par une série d'opérations destinées à parfaire son aspect et sa tenue. C'est souvent dans ces derniers gestes, discrets, que se lit le niveau d'exigence d'un atelier.",
        "Nous y consacrons le temps nécessaire : reprise des finitions, vérification des coutures et attention portée à chaque détail visible.",
      ],
      details: [
        {
          label: "Opérations",
          value: "Reprises, finitions des bords, vérification des coutures et de l'aspect général.",
        },
        {
          label: "Exigence",
          value: "Un rendu net, homogène et soigné, jusque dans les détails.",
        },
      ],
      image: images.finitionStock,
      caption: "Finitions — piles de tissus pliés",
      reverse: false,
    },
    {
      id: "controle-qualite",
      number: "06",
      kicker: "Vérification & conformité",
      title: "Contrôle qualité",
      lead: "Le contrôle qualité est le dernier rempart avant la remise d'un article : il garantit qu'aucun détail n'a été laissé au hasard.",
      paragraphs: [
        "Chaque pièce est examinée avec attention : tenue des assemblages, propreté des finitions, aspect des matières et conformité par rapport aux attentes définies.",
        "Cette étape permet d'identifier, de corriger et de valider. Elle traduit une conviction simple : la confiance se construit sur la régularité du résultat.",
      ],
      details: [
        {
          label: "Vérifications",
          value: "Assemblages, finitions, aspect de la matière et cohérence de l'ensemble.",
        },
        {
          label: "Finalité",
          value: "Une qualité constante et une relation de confiance durable.",
        },
      ],
      image: images.expertiseControle,
      caption: "Contrôle — plan de travail et tissus étalés",
      reverse: true,
    },
  ],

  /* Transitions photographiques pleine largeur entre les grands chapitres. */
  breaks: [
    {
      afterChapter: 2,
      break: {
        image: images.matiereMacro,
        lines: [
          [{ text: "La matière" }],
          [{ text: "donne le " }, { text: "ton.", accent: true }],
        ],
        caption: "Trame textile — gros plan",
        position: "center",
      },
    },
    {
      afterChapter: 4,
      break: {
        image: images.filsCoton,
        lines: [
          [{ text: "Chaque fil" }],
          [{ text: "compte.", accent: true }],
        ],
        caption: "Fils de coton — bobines d'atelier",
        position: "center",
      },
    },
  ],
};
