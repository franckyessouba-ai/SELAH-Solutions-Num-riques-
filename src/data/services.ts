export interface ServiceCategory {
  id: 'sites-web' | 'applications' | 'identite-visuelle' | 'communication-digitale';
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  items: string[];
  deliverableNote: string;
  quoteOption: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'sites-web',
    index: '01',
    title: 'Création de sites web',
    shortTitle: 'Sites web',
    summary:
      'Des sites vitrines, multipages et catalogues digitaux conçus pour valoriser votre activité et faciliter la prise de contact.',
    description:
      'Votre site Internet est souvent le premier point de rencontre avec vos futurs clients. Nous concevons des sites rapides, lisibles sur téléphone et structurés pour présenter clairement votre offre.',
    items: [
      'Sites vitrines',
      'Sites professionnels multipages',
      'Sites de présentation commerciale',
      'Catalogues digitaux',
      'Sites personnalisés',
    ],
    deliverableNote: 'Design responsive mobile, tablette et ordinateur, bases SEO incluses.',
    quoteOption: 'Création de site web',
  },
  {
    id: 'applications',
    index: '02',
    title: 'Applications et solutions numériques',
    shortTitle: 'Applications',
    summary:
      'Des applications web, outils de gestion et plateformes sur mesure pensés pour fluidifier vos usages quotidiens.',
    description:
      'Lorsque les outils standards ne suffisent plus, nous développons des applications web et prototypes fonctionnels adaptés à votre besoin métier, du concept initial jusqu’à la première version exploitable.',
    items: [
      'Applications web',
      'Outils de gestion',
      'Plateformes numériques',
      'Solutions personnalisées',
      'Prototypes et MVP',
    ],
    deliverableNote: 'Architecture claire, évolutive et centrée sur la simplicité d’usage.',
    quoteOption: 'Application ou solution numérique',
  },
  {
    id: 'identite-visuelle',
    index: '03',
    title: 'Identité visuelle et design graphique',
    shortTitle: 'Identité visuelle',
    summary:
      'Logos, cartes digitales, affiches et supports visuels cohérents pour affirmer une image professionnelle et mémorable.',
    description:
      'Une identité soignée renforce immédiatement la crédibilité de votre marque. Nous élaborons des supports graphiques harmonieux prêts pour vos réseaux sociaux, vos présentations et vos échanges clients.',
    items: [
      'Logos',
      'Cartes de visite digitales',
      'Affiches publicitaires',
      'Visuels pour réseaux sociaux',
      'Supports de communication',
    ],
    deliverableNote: 'Déclinaisons adaptées aux formats numériques et à la diffusion mobile.',
    quoteOption: 'Identité visuelle et design graphique',
  },
  {
    id: 'communication-digitale',
    index: '04',
    title: 'Communication digitale',
    shortTitle: 'Communication digitale',
    summary:
      'Structuration de votre présence en ligne, configuration WhatsApp Business et supports promotionnels ciblés.',
    description:
      'Être présent en ligne ne suffit pas : encore faut-il être clair, joignable et cohérent. Nous vous accompagnons dans la mise en place de vos canaux essentiels pour présenter votre activité avec professionnalisme.',
    items: [
      'Configuration WhatsApp Business',
      'Présentation digitale d’activité',
      'Supports promotionnels',
      'Accompagnement à la présence numérique',
    ],
    deliverableNote: 'Parcours pensé pour faciliter les échanges directs avec vos prospects.',
    quoteOption: 'Communication digitale',
  },
];
