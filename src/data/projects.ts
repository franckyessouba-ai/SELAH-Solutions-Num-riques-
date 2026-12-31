export type ProjectCategory =
  | 'Plateforme web'
  | 'Application web'
  | 'Application interactive'
  | 'Solution SaaS'
  | 'Jeu en ligne';

export type ProjectStatus =
  | 'Développé et en ligne'
  | 'En ligne · en évolution'
  | 'En développement · non fonctionnel à 100%';

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  schemaType: 'SoftwareApplication' | 'CreativeWork';
  applicationCategory?: string;
  shortDescription: string;
  problem: string;
  objective: string;
  solution: string;
  highlights: string[];
  technicalNotes: string;
  currentResult: string;
  technologies: string[];
  liveUrl: string;
  image?: string;
  artworkVariant?: 'destina' | 'clienthub';
  imageAlt: string;
  visualNotice: string;
  nature: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'maconpro-gabon',
    slug: 'maconpro-gabon',
    index: '01',
    name: 'MaçonPro Gabon',
    category: 'Plateforme web',
    status: 'En développement · non fonctionnel à 100%',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    shortDescription:
      'Plateforme numérique de mise en relation entre clients et professionnels de la maçonnerie au Gabon (projet en cours de développement, pas encore fonctionnel à 100 %).',
    problem:
      'Trouver rapidement un professionnel de la maçonnerie identifiable au Gabon demande souvent des recherches informelles et dispersées, aussi bien pour les particuliers que pour les porteurs de chantiers.',
    objective:
      'Faciliter la mise en relation entre clients et professionnels de la maçonnerie à travers une plateforme web claire, structurée et consultable sur mobile.',
    solution:
      'Conception progressive d’une interface web moderne avec React, TypeScript et Tailwind CSS, reliée à Supabase pour structurer les données de la plateforme.',
    highlights: [
      'Prototype web présentant le concept de mise en relation entre clients et professionnels de la maçonnerie au Gabon.',
      'Interface adaptative en cours d’ajustement pour smartphone et ordinateur.',
      'Socle technique combinant React, TypeScript, Tailwind CSS et Supabase.',
      'Projet encore en phase de développement : certaines fonctionnalités ne sont pas encore finalisées ni opérationnelles à 100 %.',
    ],
    technicalNotes:
      'Le projet est actuellement en cours de finalisation et n’est pas encore prêt pour un usage complet à 100 %.',
    currentResult:
      'Version préliminaire consultable en ligne via Vercel. Le projet n’est pas encore prêt ni fonctionnel à 100 %.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    liveUrl: 'https://maconpro-gabon-nine.vercel.app',
    image: '/src/assets/images/project_maconpro_1798725685431.jpg',
    imageAlt:
      'Illustration conceptuelle architecturale monochrome représentant MaçonPro Gabon, plateforme de mise en relation en maçonnerie au Gabon.',
    visualNotice: 'Illustration conceptuelle (non-capture de l’interface)',
    nature: 'Projet en cours de développement',
  },
  {
    id: 'quiz-africa',
    slug: 'quiz-africa',
    index: '02',
    name: 'Quiz Africa',
    category: 'Application interactive',
    status: 'Développé et en ligne',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'GameApplication',
    shortDescription:
      'Application interactive de quiz et de divertissement autour des connaissances et de la culture.',
    problem:
      'Les utilisateurs recherchent des expériences ludiques et culturelles accessibles instantanément depuis un navigateur mobile, sans téléchargement lourd.',
    objective:
      'Proposer une application interactive de quiz fluide et agréable, dédiée aux connaissances et à la culture.',
    solution:
      'Développement d’une application web interactive assemblée avec Google AI Studio, Firebase et des technologies frontend web.',
    highlights: [
      'Expérience de quiz interactive autour des connaissances et de la culture.',
      'Accès immédiat depuis navigateur sur téléphone, tablette ou ordinateur.',
      'Intégration de services Firebase pour accompagner les fonctionnalités de l’application.',
    ],
    technicalNotes:
      'Aucune contrainte technique critique publiée ; la priorité est donnée à la réactivité de l’interface de quiz sur petits écrans.',
    currentResult:
      'Application interactive déployée en ligne sur Vercel et consultable directement par simple lien.',
    technologies: ['Google AI Studio', 'Firebase', 'Technologies frontend web'],
    liveUrl: 'https://quiz-africa.vercel.app',
    image: '/src/assets/images/project_quizafrica_1798725687062.jpg',
    imageAlt:
      'Illustration conceptuelle monochrome d’une sculpture géométrique évoquant la culture africaine pour Quiz Africa.',
    visualNotice: 'Illustration conceptuelle (non-capture de l’interface)',
    nature: 'Projet développé par SELAH',
  },
  {
    id: 'selah-showdown',
    slug: 'selah-showdown',
    index: '03',
    name: 'Selah Showdown',
    category: 'Jeu en ligne',
    status: 'Développé et en ligne',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'GameApplication',
    shortDescription:
      'Jeu interactif proposant une expérience ludique en ligne.',
    problem:
      'Concevoir un jeu accessible directement dans le navigateur web, léger à charger et réactif lors des interactions.',
    objective:
      'Offrir une expérience de jeu interactive fluide et directe, appuyée sur les standards web.',
    solution:
      'Réalisation en HTML, CSS et JavaScript, associée à Supabase pour la couche de services connectés.',
    highlights: [
      'Expérience ludique accessible en ligne sans installation préalable.',
      'Interface dynamique construite avec HTML, CSS et JavaScript.',
      'Connexion à Supabase pour accompagner la logique en ligne du jeu.',
    ],
    technicalNotes:
      'Aucune difficulté technique documentée publiquement ; architecture volontairement légère pour préserver la fluidité de chargement.',
    currentResult:
      'Jeu déployé et accessible en ligne via Vercel.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    liveUrl: 'https://selah-showdown.vercel.app',
    image: '/src/assets/images/project_selah_showdown_1798725686847.jpg',
    imageAlt:
      'Illustration conceptuelle monochrome de pions géométriques sur un plateau sombre pour Selah Showdown.',
    visualNotice: 'Illustration conceptuelle (non-capture de l’interface)',
    nature: 'Projet développé par SELAH',
  },
  {
    id: 'gabon-mots',
    slug: 'gabon-mots',
    index: '04',
    name: 'Gabon Mots',
    category: 'Jeu en ligne',
    status: 'Développé et en ligne',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'GameApplication',
    shortDescription:
      'Jeu de mots mêlés proposant une expérience de réflexion et de divertissement.',
    problem:
      'Proposer un jeu de lettres et de réflexion immédiat, lisible sur mobile et dénué de dépendances lourdes.',
    objective:
      'Développer un jeu de mots mêlés clair, rapide à charger et agréable à parcourir depuis tout navigateur.',
    solution:
      'Développement frontend pur en HTML, CSS et JavaScript pour une exécution directe côté navigateur.',
    highlights: [
      'Mécanique de mots mêlés orientée réflexion et divertissement.',
      'Chargement léger grâce à une base HTML, CSS et JavaScript sans framework lourd.',
      'Prise en main immédiate sur smartphone et ordinateur.',
    ],
    technicalNotes:
      'L’architecture sans dépendance lourde permet une ouverture directe même sur des connexions mobiles modestes.',
    currentResult:
      'Jeu web en ligne déployé sur Vercel.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://gabon-mots.vercel.app',
    image: '/src/assets/images/project_gabon_mots_1798725687063.jpg',
    imageAlt:
      'Illustration conceptuelle monochrome vue de dessus d’une grille de tuiles évoquant Gabon Mots.',
    visualNotice: 'Illustration conceptuelle (non-capture de l’interface)',
    nature: 'Projet développé par SELAH',
  },
  {
    id: 'destina',
    slug: 'destina',
    index: '05',
    name: 'Destina',
    category: 'Application web',
    status: 'En ligne · en évolution',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'SocialNetworkingApplication',
    shortDescription:
      'Application numérique chrétienne de mise en relation et d’échanges anonymes, centrée sur la foi et les valeurs chrétiennes.',
    problem:
      'Offrir un espace numérique dédié aux personnes souhaitant échanger et entrer en relation dans un cadre respectueux des valeurs chrétiennes, avec une approche d’échanges anonymes.',
    objective:
      'Créer une application web accessible qui favorise des échanges bienveillants et anonymes autour de la foi et des valeurs chrétiennes.',
    solution:
      'Développement avec React, Firebase et Firestore pour proposer une expérience web interactive appuyée sur une base temps réel.',
    highlights: [
      'Positionnement centré sur la foi et les valeurs chrétiennes.',
      'Parcours de mise en relation et d’échanges anonymes.',
      'Architecture web reposant sur React, Firebase et Firestore.',
    ],
    technicalNotes:
      'Aucune difficulté technique publiée à ce stade ; la structuration des données sous Firestore accompagne l’évolution progressive des parcours d’échange.',
    currentResult:
      'Application accessible en ligne sur Vercel et appelée à évoluer selon les besoins identifiés.',
    technologies: ['React', 'Firebase', 'Firestore'],
    liveUrl: 'https://destina-alpha.vercel.app',
    artworkVariant: 'destina',
    imageAlt:
      'Illustration conceptuelle minimaliste noire, blanche, bleu électrique et cyan représentant Destina, application chrétienne d’échanges anonymes.',
    visualNotice: 'Illustration conceptuelle (non-capture de l’interface)',
    nature: 'Projet développé par SELAH · en évolution',
  },
  {
    id: 'clienthub',
    slug: 'clienthub',
    index: '06',
    name: 'ClientHub',
    category: 'Solution SaaS',
    status: 'En ligne · en évolution',
    schemaType: 'SoftwareApplication',
    applicationCategory: 'BusinessApplication',
    shortDescription:
      'Solution SaaS de gestion de la relation client destinée notamment aux entrepreneurs, commerces et petites entreprises.',
    problem:
      'Les entrepreneurs, commerces et petites entreprises ont souvent besoin d’un outil simple et centralisé pour organiser le suivi de leurs clients et de leur activité commerciale au quotidien.',
    objective:
      'Proposer des outils numériques accessibles de gestion de la relation client et de suivi d’activité commerciale.',
    solution:
      'Conception d’une application web SaaS bâtie avec React et Firebase pour centraliser l’interface de suivi dans le navigateur.',
    highlights: [
      'Orientation dédiée aux entrepreneurs, commerces et petites entreprises.',
      'Approche centrée sur la gestion de la relation client et le suivi de l’activité commerciale.',
      'Socle technique construit avec React et Firebase.',
    ],
    technicalNotes:
      'Projet SaaS en évolution continue ; les fonctionnalités sont enrichies progressivement en fonction des usages visés.',
    currentResult:
      'Application en ligne déployée sur Vercel à titre de démonstration et de base évolutive.',
    technologies: ['React', 'Firebase'],
    liveUrl: 'https://clienthub-sable.vercel.app',
    artworkVariant: 'clienthub',
    imageAlt:
      'Illustration conceptuelle minimaliste noire, blanche, bleu électrique et cyan représentant ClientHub, solution SaaS de suivi client.',
    visualNotice: 'Illustration conceptuelle (non-capture de l’interface)',
    nature: 'Projet développé par SELAH · en évolution',
  },
];

export const PROJECT_CATEGORIES: Array<'Tous' | ProjectCategory> = [
  'Tous',
  'Plateforme web',
  'Application web',
  'Application interactive',
  'Solution SaaS',
  'Jeu en ligne',
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
