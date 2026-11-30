// Contenu du CV. Les textes entre crochets sont à remplacer par les vôtres.

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export type Formation = {
  title: string;
  school: string;
  period: string;
};

export type Technologie = {
  name: string;
  description: string;
};

export type Competence = {
  category: string;
  items: Technologie[];
};

export type Projet = {
  name: string;
  description: string;
  stack: string;
  url?: string;
};

// Types d'icônes disponibles : mail, github, linkedin, site
export type ContactType = "mail" | "github" | "linkedin" | "site";

export type Contact = {
  type: ContactType;
  label: string;
  href: string;
};

export const profil = {
  nom: "Mathéo Maroille",
  titre: "Étudiant en BUT Informatique",
  resume:
    "[Deux phrases : ce que vous étudiez, ce que vous cherchez (stage, alternance) et le domaine qui vous intéresse.]",
  contacts: [
    {
      type: "mail",
      label: "matheo.maroille@gmail.com",
      href: "mailto:matheo.maroille@gmail.com",
    },
    { type: "github", label: "GitHub", href: "https://github.com/" },
    {
      type: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
    },
  ] satisfies Contact[],
};

export const experiences: Experience[] = [
  {
    role: "[Intitulé du poste]",
    company: "[Entreprise]",
    period: "2025",
    description:
      "[Missions confiées, outils utilisés et résultat concret en une ou deux phrases.]",
  },
];

export const formations: Formation[] = [
  {
    title: "BUT Informatique",
    school: "[IUT]",
    period: "2023 à 2026",
  },
];

export const projets: Projet[] = [
  {
    name: "[Nom du projet]",
    description: "[Ce qu'il fait et ce que vous y avez appris.]",
    stack: "TypeScript, Next.js",
  },
];

// Chaque technologie s'ouvre et se ferme avec un bouton. Remplacez les textes
// entre crochets par votre propre expérience.
export const competences: Competence[] = [
  {
    category: "Langages",
    items: [
      {
        name: "TypeScript",
        description:
          "JavaScript avec des types vérifiés avant l'exécution. [Précisez le projet où vous l'avez utilisé.]",
      },
      {
        name: "Java",
        description:
          "Langage orienté objet vu en cours. [Précisez ce que vous avez construit avec.]",
      },
      {
        name: "SQL",
        description:
          "Langage d'interrogation des bases de données relationnelles. [Précisez le contexte.]",
      },
    ],
  },
  {
    category: "Web",
    items: [
      {
        name: "React",
        description:
          "Bibliothèque pour construire des interfaces à base de composants. [Précisez vos réalisations.]",
      },
      {
        name: "Next.js",
        description:
          "Framework React utilisé pour ce site, exporté en HTML statique pour limiter le poids et la consommation.",
      },
    ],
  },
  {
    category: "Outils",
    items: [
      {
        name: "Git",
        description:
          "Gestion de versions pour travailler à plusieurs. [Précisez votre usage.]",
      },
      {
        name: "Docker",
        description:
          "Conteneurs pour reproduire un même environnement partout. [Précisez votre usage.]",
      },
      {
        name: "Jenkins",
        description:
          "Serveur d'intégration continue vu dans le cours d'automatisation. [Précisez votre usage.]",
      },
    ],
  },
];
