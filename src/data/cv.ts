// Contenu du CV. Tout le texte du site se modifie ici.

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
    "En BUT Informatique à l'IUT de Lens, je suis sérieux, curieux et motivé. Du développement web aux bases de données, en passant par l'automatisation et la virtualisation, mes compétences évoluent en permanence.",
  contacts: [
    {
      type: "mail",
      label: "matheopro.mrl@gmail.com",
      href: "mailto:matheopro.mrl@gmail.com",
    },
    {
      type: "github",
      label: "GitHub",
      href: "https://github.com/matheomrl",
    },
  ] satisfies Contact[],
};

export const experiences: Experience[] = [
  {
    role: "Développeur",
    company: "Cafeyn, Paris",
    period: "Mai à août 2026",
    description:
      "Mise en place d'un serveur MCP (Model Context Protocol) pour le support du back office.",
  },
  {
    role: "Vendeur en CDD",
    company: "CCV",
    period: "Décembre 2025",
    description:
      "Accueil et conseil des clients, gestion des stocks et mise en rayon pendant la période des fêtes.",
  },
  {
    role: "Président",
    company: "Bureau des étudiants",
    period: "Vie associative",
    description:
      "Animation de la vie étudiante, gestion administrative et financière du BDE.",
  },
];

export const formations: Formation[] = [
  {
    title: "BUT Informatique",
    school: "IUT de Lens",
    period: "2024 à 2027",
  },
  {
    title: "Certificat de formation à la gestion associative",
    school: "IUT de Lens et Le Toit Commun, Lens",
    period: "2024 à 2025",
  },
  {
    title: "Baccalauréat technologique STI2D, systèmes d'information et numérique",
    school: "Lycée Henri Darras, Liévin",
    period: "2022 à 2023",
  },
];

export const projets: Projet[] = [
  {
    name: "NeonFront",
    description:
      "Jeu de stratégie en temps réel par navigateur : on conquiert des territoires, on gère son économie et on s'allie ou on trahit, dans des salons privés entre amis. Le serveur Node.js gère la partie et parle aux joueurs par WebSocket, donc il doit tourner en permanence sur un serveur, avec du HTTPS. Le projet est écrit en TypeScript, avec des tests et une intégration continue.",
    stack: "TypeScript, React, PixiJS, Node.js, Socket.io",
  },
  {
    name: "Scripts Lua pour serveurs FiveM",
    description:
      "Développement de scripts en Lua pour des serveurs FiveM, le mode multijoueur de GTA V, à partir de la base ESX Legacy. Comme NeonFront, un serveur FiveM doit tourner en permanence, sur une machine dédiée ou un VPS.",
    stack: "Lua, ESX Legacy, FiveM",
  },
  {
    name: "Site de l'association Solid'air",
    description:
      "Création du site de l'association pour apprendre les bases de React. Projet en cours.",
    stack: "React, JavaScript",
  },
  {
    name: "Jeu 2D en Java",
    description: "Conception et développement d'un jeu vidéo 2D en Java.",
    stack: "Java",
  },
  {
    name: "Portfolio",
    description:
      "Site personnel pour présenter mes projets et mes compétences, écrit à la main.",
    stack: "HTML, CSS, JavaScript",
  },
];

// Chaque technologie s'ouvre et se ferme avec un bouton.
export const competences: Competence[] = [
  {
    category: "Langages",
    items: [
      {
        name: "Java",
        description:
          "Langage principal de mes cours de programmation objet : jeu 2D, API Spring, algorithmes de graphes.",
      },
      {
        name: "Python",
        description:
          "Scripts, tests avec pytest, génération d'images avec Stable Diffusion et apprentissage par renforcement.",
      },
      {
        name: "TypeScript",
        description:
          "JavaScript avec des types vérifiés avant l'exécution. Utilisé pour NeonFront et pour ce CV.",
      },
      {
        name: "C#",
        description: "Utilisé dans un projet personnel, MonkeyApp.",
      },
      {
        name: "PHP",
        description:
          "Langage côté serveur pour le web dynamique, vu avec le framework Laravel.",
      },
      {
        name: "Bash",
        description:
          "Scripts shell pour automatiser des tâches, vus en cours d'automatisation de la chaîne de production.",
      },
    ],
  },
  {
    category: "Web",
    items: [
      {
        name: "HTML et CSS",
        description:
          "La base de tous mes sites. Ce CV n'utilise aucun framework CSS.",
      },
      {
        name: "JavaScript",
        description: "Utilisé pour mon portfolio et le site de Solid'air.",
      },
      {
        name: "React",
        description:
          "Interfaces à base de composants : site de l'association Solid'air et travaux dirigés autour d'API (villes, Rick and Morty).",
      },
      {
        name: "Next.js",
        description:
          "Framework React de ce CV, exporté en HTML statique pour limiter le poids et la consommation.",
      },
      {
        name: "Spring Boot",
        description:
          "API REST en Java : contrôleurs, services, persistance JPA, DTO avec MapStruct, validation, sécurité par JWT et documentation OpenAPI.",
      },
      {
        name: "Laravel",
        description: "Framework PHP pour construire des applications web.",
      },
      {
        name: "Flask",
        description: "Micro-framework Python pour de petites API web.",
      },
    ],
  },
  {
    category: "Bases de données",
    items: [
      {
        name: "SQL",
        description: "Requêtes et modélisation de bases relationnelles.",
      },
      {
        name: "PostgreSQL",
        description: "Base de données relationnelle open source.",
      },
      {
        name: "SQLite",
        description:
          "Base embarquée dans un fichier, utilisée avec JPA dans les API Spring.",
      },
      {
        name: "Apache Derby",
        description: "Base de données relationnelle embarquée écrite en Java.",
      },
      {
        name: "MongoDB",
        description: "Base NoSQL orientée documents, vue en cours.",
      },
      {
        name: "Neo4j",
        description:
          "Base orientée graphes, interrogée avec le langage Cypher.",
      },
      {
        name: "Cassandra",
        description: "Base NoSQL orientée colonnes et distribuée.",
      },
      {
        name: "Apache Spark",
        description: "Traitement de données volumineuses, vu en travaux pratiques.",
      },
    ],
  },
  {
    category: "DevOps et outils",
    items: [
      {
        name: "Git et GitLab",
        description:
          "Branches, fusions et GitFlow simplifié, sur les dépôts GitLab de l'université.",
      },
      {
        name: "Jenkins",
        description:
          "Intégration continue : pipelines de compilation et de tests.",
      },
      {
        name: "Selenium et pytest",
        description:
          "Tests automatisés d'interfaces web et de code Python.",
      },
      {
        name: "Docker et Podman",
        description:
          "Conteneurs : Dockerfile pour déployer une API, Podman en cours de virtualisation avancée.",
      },
      {
        name: "Nomad",
        description:
          "Orchestrateur de HashiCorp vu en travaux pratiques de virtualisation avancée.",
      },
      {
        name: "Gradle et Maven",
        description: "Outils de construction et de gestion des dépendances Java.",
      },
      {
        name: "SonarQube",
        description: "Analyse de la qualité du code d'une API Spring.",
      },
      {
        name: "Bruno",
        description: "Client HTTP pour tester les routes des API REST.",
      },
      {
        name: "Suite JetBrains",
        description:
          "IntelliJ IDEA et les autres environnements JetBrains, au quotidien.",
      },
    ],
  },
  {
    category: "IA",
    items: [
      {
        name: "MCP",
        description:
          "Model Context Protocol : serveur mis en place pendant mon stage chez Cafeyn pour le support du back office.",
      },
      {
        name: "Stable Diffusion",
        description:
          "Génération d'images depuis Python et fine-tuning LoRA en travaux pratiques.",
      },
      {
        name: "Apprentissage par renforcement",
        description:
          "Q-learning et réseaux DQN sur les environnements FrozenLake et CarRacing.",
      },
      {
        name: "Réseaux de neurones",
        description:
          "Modèle affine et perceptron multicouche, programmés en Python.",
      },
    ],
  },
  {
    category: "Méthodes",
    items: [
      {
        name: "Scrum",
        description:
          "Méthode agile : sprints, daily stand-up, rétrospective, rôles de Product Owner et de Scrum Master.",
      },
      {
        name: "SOLID et patrons de conception",
        description:
          "Responsabilité unique, ouverture et fermeture, patrons de création, de structure et de comportement, appliqués en Java.",
      },
      {
        name: "Qualité algorithmique",
        description:
          "Complexité des algorithmes, structures de données efficaces, profilage en Java et en Python.",
      },
      {
        name: "Gestion associative et budget",
        description:
          "Budget, trésorerie et coût du travail vus en cours de management, mis en pratique au BDE.",
      },
    ],
  },
  {
    category: "Systèmes",
    items: [
      {
        name: "Linux",
        description: "Utilisation en ligne de commande, scripts et serveurs.",
      },
      {
        name: "Windows",
        description: "Système utilisé au quotidien pour le développement.",
      },
    ],
  },
];
