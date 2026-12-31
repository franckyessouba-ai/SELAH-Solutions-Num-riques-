import { ServiceCategory } from './services';
import { PricingItem } from './pricing';
import { ProjectCategory, ProjectItem } from './projects';
import { FaqItem } from './faq';

export const EN_COMPANY = {
  brandSuffix: 'Digital Solutions',
  slogan: 'Bringing your digital ambitions to life.',
  secondaryLine: 'From ideas to solutions, we build your digital presence.',
  heroTitle: 'Turn your ideas into digital solutions.',
  heroDescription:
    'Websites, web apps, visual identity, and digital communication: we design solutions tailored to your ambitions and your business, from Libreville, Gabon to French-speaking Africa and worldwide.',
  zone: 'Libreville, Gabon · French-speaking Africa · International',
  availabilityNote:
    'Direct communication by phone, WhatsApp, or email in Gabon, across French-speaking Africa, and internationally.',
  defaultWhatsAppGreeting:
    'Hello SELAH | Solutions Numériques, I would like to discuss a digital project with you.',
  audiences: [
    'Entrepreneurs',
    'Merchants',
    'Artisans',
    'Freelancers',
    'Small and medium businesses',
    'Associations and organizations',
  ],
  mission:
    'Helping businesses, freelancers, and organizations strengthen their digital presence, elevate their brand image, and grow their activity with clear, accessible digital solutions tailored to their reality.',
  vision:
    'Making professional digital work genuinely accessible to project owners in Gabon and French-speaking Africa, with a consistent standard of design and technical quality.',
} as const;

export const EN_WHY_SELAH = [
  {
    index: '01',
    title: 'Solutions built around real needs',
    description:
      'Every project starts from your actual business, your budget, and how your visitors really use the web — with no unnecessary bloat.',
  },
  {
    index: '02',
    title: 'Creative approach',
    description:
      'Interfaces and visual assets designed to stand out with intention, far from interchangeable generic templates.',
  },
  {
    index: '03',
    title: 'Professional design',
    description:
      'A cohesive, legible, refined visual direction across smartphones, tablets, and desktops to inspire trust at first glance.',
  },
  {
    index: '04',
    title: 'Personalized guidance',
    description:
      'Direct, transparent follow-through at every stage: scoping, design, revisions, and launch.',
  },
  {
    index: '05',
    title: 'Focus on user experience',
    description:
      'Smooth journeys, clear hierarchy, and straightforward actions so visitors immediately find what they need.',
  },
] as const;

export const EN_VALUES = [
  {
    index: '01',
    title: 'Creativity',
    description: 'Crafting original identities and interfaces that serve substance as much as style.',
  },
  {
    index: '02',
    title: 'Innovation',
    description: 'Using modern web tools thoughtfully to solve concrete, everyday problems.',
  },
  {
    index: '03',
    title: 'Professionalism',
    description: 'Holding a high standard for visual quality, code clarity, and agreed project scope.',
  },
  {
    index: '04',
    title: 'Simplicity',
    description: 'Making technology easy to understand, easy to use, and direct for your customers.',
  },
  {
    index: '05',
    title: 'Adaptability',
    description: 'Adjusting solutions to local realities, mobile connections, and how your business evolves.',
  },
  {
    index: '06',
    title: 'Commitment',
    description: 'Taking every project seriously, from initial thinking all the way through launch.',
  },
] as const;

export const EN_WORK_APPROACH = [
  {
    step: '01',
    title: 'Discovery & scoping',
    description:
      'We clarify your goals, audience, available content, and a realistic scope for the solution.',
  },
  {
    step: '02',
    title: 'Concept & design',
    description:
      'We structure user flows, visual identity, and layouts to validate direction before development.',
  },
  {
    step: '03',
    title: 'Build & refinement',
    description:
      'We develop the website, app, or visual assets with top priority on mobile rendering and smooth speed.',
  },
  {
    step: '04',
    title: 'Testing & launch',
    description:
      'We verify navigation, links, forms, and readability across screen sizes before delivery.',
  },
] as const;

export const EN_SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'sites-web',
    index: '01',
    title: 'Website creation',
    shortTitle: 'Websites',
    summary:
      'Showcase sites, multi-page websites, and digital catalogs built to highlight your business and make contact effortless.',
    description:
      'Your website is often the first meeting point with future clients. We build fast, mobile-ready sites structured to present your offering clearly.',
    items: [
      'Showcase websites',
      'Professional multi-page websites',
      'Commercial presentation sites',
      'Digital catalogs',
      'Custom websites',
    ],
    deliverableNote: 'Responsive design for mobile, tablet, and desktop, with core SEO foundations.',
    quoteOption: 'Website creation',
  },
  {
    id: 'applications',
    index: '02',
    title: 'Apps & digital solutions',
    shortTitle: 'Web apps',
    summary:
      'Web applications, management tools, and custom platforms crafted to streamline your everyday operations.',
    description:
      'When off-the-shelf tools fall short, we build web apps and functional prototypes tailored to your workflow — from initial concept to a usable first release.',
    items: [
      'Web applications',
      'Management tools',
      'Digital platforms',
      'Custom solutions',
      'Prototypes and MVPs',
    ],
    deliverableNote: 'Clear, maintainable architecture focused on ease of use.',
    quoteOption: 'Web app or digital solution',
  },
  {
    id: 'identite-visuelle',
    index: '03',
    title: 'Visual identity & graphic design',
    shortTitle: 'Visual identity',
    summary:
      'Logos, digital business cards, promotional posters, and cohesive visuals to establish a credible, memorable brand.',
    description:
      'A thoughtful identity immediately builds trust. We create consistent graphic assets ready for social media, presentations, and client conversations.',
    items: [
      'Logos',
      'Digital business cards',
      'Promotional posters',
      'Social media visuals',
      'Communication assets',
    ],
    deliverableNote: 'Delivered in formats tailored for digital channels and mobile sharing.',
    quoteOption: 'Visual identity and graphic design',
  },
  {
    id: 'communication-digitale',
    index: '04',
    title: 'Digital communication',
    shortTitle: 'Digital communication',
    summary:
      'Structuring your online presence, WhatsApp Business setup, and targeted promotional materials.',
    description:
      'Being online is only the first step: you also need to be clear, reachable, and consistent. We help set up the essential channels to present your business professionally.',
    items: [
      'WhatsApp Business setup',
      'Digital business presentation',
      'Promotional materials',
      'Digital presence guidance',
    ],
    deliverableNote: 'Structured to make direct conversations with prospects simple.',
    quoteOption: 'Digital communication',
  },
];

export const EN_PRICING_CATEGORY_LABELS: Record<
  'Tous' | PricingItem['category'],
  string
> = {
  Tous: 'All',
  'Identité & visuels': 'Identity & visuals',
  Communication: 'Communication',
  'Sites & solutions': 'Websites & solutions',
};

export const EN_PRICING_ITEMS: PricingItem[] = [
  {
    id: 'mini-affiche',
    label: 'Mini promotional poster',
    price: 'From 3,000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'pack-3-affiches',
    label: 'Pack of 3 posters',
    price: '5,000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'logo-simple',
    label: 'Simple logo',
    price: 'From 5,000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'carte-visite-digitale',
    label: 'Digital business card',
    price: 'From 5,000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'pack-identite-digitale',
    label: 'Digital identity pack',
    price: '15,000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'config-whatsapp-business',
    label: 'WhatsApp Business setup',
    price: 'From 5,000 FCFA',
    category: 'Communication',
    serviceRef: 'communication-digitale',
  },
  {
    id: 'page-presentation',
    label: 'Single presentation page',
    price: 'From 25,000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'catalogue-digital',
    label: 'Digital catalog',
    price: 'From 35,000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'mini-site-vitrine',
    label: 'Mini showcase website',
    price: 'From 50,000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'site-multipage-pro',
    label: 'Professional multi-page website',
    price: 'From 100,000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'application-specifique',
    label: 'Custom web app or solution',
    price: 'Custom quote',
    category: 'Sites & solutions',
    serviceRef: 'applications',
  },
];

export const EN_PRICING_DISCLAIMER =
  'These prices are indicative starting points to help you plan your budget. Final pricing depends on complexity, requested features, content preparation, and the exact scope of your project.';

export const EN_PROJECT_CATEGORY_LABELS: Record<'Tous' | ProjectCategory, string> = {
  Tous: 'All',
  'Plateforme web': 'Web platform',
  'Application web': 'Web app',
  'Application interactive': 'Interactive app',
  'Solution SaaS': 'SaaS solution',
  'Jeu en ligne': 'Online game',
};

export interface EnProjectOverride {
  statusLabel: string;
  shortDescription: string;
  problem: string;
  objective: string;
  solution: string;
  highlights: string[];
  technicalNotes: string;
  currentResult: string;
  technologies: string[];
  imageAlt: string;
  visualNotice: string;
  nature: string;
}

export const EN_PROJECTS_BY_ID: Record<string, EnProjectOverride> = {
  'maconpro-gabon': {
    statusLabel: 'In development · not yet 100% functional',
    shortDescription:
      'Digital platform connecting clients with masonry professionals in Gabon (still in development, not yet ready or 100% functional).',
    problem:
      'Quickly finding an identifiable masonry professional in Gabon often relies on informal, scattered searches for both homeowners and construction project owners.',
    objective:
      'Make connecting clients and masonry professionals easier through a clear, structured, mobile-accessible web platform.',
    solution:
      'Progressive design of a modern web interface built with React, TypeScript, and Tailwind CSS, connected to Supabase to structure platform data.',
    highlights: [
      'Web prototype presenting the concept of connecting clients with masonry professionals in Gabon.',
      'Responsive interface currently being refined for smartphones and desktops.',
      'Technical foundation combining React, TypeScript, Tailwind CSS, and Supabase.',
      'Still in active development: several features are not finalized or 100% functional yet.',
    ],
    technicalNotes:
      'This project is currently being finalized and is not yet ready for full production use.',
    currentResult:
      'Preliminary version viewable online on Vercel. The project is not yet ready or 100% functional.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    imageAlt:
      'Minimalist monochrome architectural concept illustration representing MaçonPro Gabon.',
    visualNotice: 'Conceptual illustration (not a live interface screenshot)',
    nature: 'Project currently in development',
  },
  'quiz-africa': {
    statusLabel: 'Built and live',
    shortDescription:
      'Interactive quiz and entertainment web app centered around general knowledge and culture.',
    problem:
      'Users look for fun, cultural experiences they can open instantly from a mobile browser without heavy downloads.',
    objective:
      'Deliver a smooth, engaging quiz app dedicated to knowledge and culture.',
    solution:
      'Interactive web application built with Google AI Studio, Firebase, and web frontend technologies.',
    highlights: [
      'Interactive quiz experience exploring knowledge and culture.',
      'Instant browser access across phone, tablet, and desktop.',
      'Firebase integration supporting the application features.',
    ],
    technicalNotes:
      'No critical technical issues publicly documented; priority is placed on responsive quiz interaction on small screens.',
    currentResult:
      'Interactive application deployed live on Vercel and accessible directly via link.',
    technologies: ['Google AI Studio', 'Firebase', 'Web frontend technologies'],
    imageAlt:
      'Monochrome geometric sculpture concept illustration representing Quiz Africa.',
    visualNotice: 'Conceptual illustration (not a live interface screenshot)',
    nature: 'Project built by SELAH',
  },
  'selah-showdown': {
    statusLabel: 'Built and live',
    shortDescription:
      'Interactive game delivering a playful online browser experience.',
    problem:
      'Building a game accessible directly in the web browser that loads fast and feels responsive.',
    objective:
      'Provide a smooth, direct interactive online game grounded in standard web technologies.',
    solution:
      'Built with HTML, CSS, and JavaScript, paired with Supabase for connected online services.',
    highlights: [
      'Playable online experience requiring no installation.',
      'Dynamic interface crafted with HTML, CSS, and JavaScript.',
      'Connected to Supabase to support online gameplay logic.',
    ],
    technicalNotes:
      'No publicly documented technical blockers; intentionally lightweight architecture to keep loading fast.',
    currentResult: 'Game deployed and publicly accessible online on Vercel.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
    imageAlt:
      'Monochrome concept illustration of geometric game pieces on a dark board representing Selah Showdown.',
    visualNotice: 'Conceptual illustration (not a live interface screenshot)',
    nature: 'Project built by SELAH',
  },
  'gabon-mots': {
    statusLabel: 'Built and live',
    shortDescription:
      'Word-search puzzle game offering a relaxing brain-teaser experience.',
    problem:
      'Offering an immediate, mobile-legible word puzzle with zero heavy framework dependencies.',
    objective:
      'Build a clean, fast-loading word-search game enjoyable on any browser.',
    solution:
      'Pure frontend implementation using HTML, CSS, and JavaScript running directly in the browser.',
    highlights: [
      'Word-search mechanics designed for focus and entertainment.',
      'Lightweight loading powered by vanilla HTML, CSS, and JavaScript.',
      'Immediate usability on smartphones and desktop computers.',
    ],
    technicalNotes:
      'The dependency-free setup enables direct access even on modest mobile data connections.',
    currentResult: 'Web game deployed live on Vercel.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    imageAlt:
      'Top-down monochrome tile grid concept illustration representing Gabon Mots.',
    visualNotice: 'Conceptual illustration (not a live interface screenshot)',
    nature: 'Project built by SELAH',
  },
  destina: {
    statusLabel: 'Live · evolving',
    shortDescription:
      'Christian digital app for connection and anonymous conversations, centered on faith and Christian values.',
    problem:
      'Providing a dedicated online space for people wishing to exchange and connect respectfully around Christian values with anonymous conversations.',
    objective:
      'Build an accessible web app fostering thoughtful, anonymous exchanges centered on faith and Christian values.',
    solution:
      'Developed with React, Firebase, and Firestore to deliver an interactive experience backed by a real-time database.',
    highlights: [
      'Positioning centered on faith and Christian values.',
      'Connection and anonymous exchange user flows.',
      'Web architecture built on React, Firebase, and Firestore.',
    ],
    technicalNotes:
      'No critical technical issues published; Firestore data structure supports ongoing evolution of exchange flows.',
    currentResult:
      'Application live on Vercel and evolving progressively as needs emerge.',
    technologies: ['React', 'Firebase', 'Firestore'],
    imageAlt:
      'Minimalist black, white, electric blue, and cyan concept illustration representing Destina.',
    visualNotice: 'Conceptual illustration (not a live interface screenshot)',
    nature: 'Project built by SELAH · evolving',
  },
  clienthub: {
    statusLabel: 'Live · evolving',
    shortDescription:
      'SaaS customer relationship management solution aimed at entrepreneurs, shops, and small businesses.',
    problem:
      'Entrepreneurs, shops, and small businesses often need a simple centralized tool to organize customer follow-up and daily commercial activity.',
    objective:
      'Offer accessible digital tools for managing customer relationships and tracking commercial activity.',
    solution:
      'SaaS web app built with React and Firebase to centralize the tracking interface in the browser.',
    highlights: [
      'Designed with entrepreneurs, shops, and small businesses in mind.',
      'Focused on customer relationship management and activity tracking.',
      'Technical foundation built with React and Firebase.',
    ],
    technicalNotes:
      'Evolving SaaS project; features are expanded progressively based on target use cases.',
    currentResult:
      'Web application deployed on Vercel as a demonstration and evolving foundation.',
    technologies: ['React', 'Firebase'],
    imageAlt:
      'Minimalist black, white, electric blue, and cyan concept illustration representing ClientHub.',
    visualNotice: 'Conceptual illustration (not a live interface screenshot)',
    nature: 'Project built by SELAH · evolving',
  },
};

export const EN_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'qui-est-selah',
    question: 'Who is SELAH | Solutions Numériques?',
    answer:
      'SELAH | Solutions Numériques is a digital services agency based in Libreville, Gabon. We support entrepreneurs, merchants, artisans, freelancers, small and medium businesses, and associations in building their digital presence and web tools.',
  },
  {
    id: 'quels-services',
    question: 'What services does SELAH offer?',
    answer:
      'SELAH covers four complementary areas: website creation (showcase sites, multi-page sites, digital catalogs), apps and digital solutions (web apps, management tools, prototypes and MVPs), visual identity and graphic design (logos, digital business cards, posters, social media visuals), and digital communication (WhatsApp Business setup, digital business presentation, promotional materials).',
  },
  {
    id: 'ou-intervient-selah',
    question: 'Where does SELAH operate?',
    answer:
      'Our primary base is Libreville and across Gabon. Through structured remote collaboration by phone, WhatsApp, and email, we also work with clients across French-speaking Africa and internationally.',
  },
  {
    id: 'sites-internet-gabon',
    question: 'Does SELAH build websites in Gabon?',
    answer:
      'Yes. Website creation in Gabon — especially in Libreville — is one of our core services. Every website is built to render cleanly on smartphones, tablets, and desktops with a clear structure focused on contact conversion and search visibility.',
  },
  {
    id: 'application-web',
    question: 'Can SELAH develop a web application?',
    answer:
      'Yes. We design web apps, connection platforms, management tools, and prototypes (MVPs) tailored to each agreed scope. Live projects like Quiz Africa, Destina, and ClientHub — as well as MaçonPro Gabon, which is still in development — illustrate this work.',
  },
  {
    id: 'commerce-pme',
    question: 'Can SELAH support a local shop or small business?',
    answer:
      'Yes. Our offerings include accessible formats for shops, artisans, and small businesses: logo design, poster packs, digital business cards, WhatsApp Business setup, digital catalogs, mini showcase sites, and tailored tracking tools.',
  },
  {
    id: 'obtenir-devis',
    question: 'How can I request a quote?',
    answer:
      'Visit the Contact & Quote page to describe your need (service type, project description, approximate budget, and preferred timeline). The form builds a structured message that you send directly on SELAH’s official WhatsApp. Prices shown on the Services page are indicative; final quotes depend on complexity and exact scope.',
  },
  {
    id: 'contacter-selah',
    question: 'How do I contact SELAH?',
    answer:
      'You can reach SELAH | Solutions Numériques by phone at 074 21 58 62 (Gabon), on WhatsApp at +241 74 21 58 62 (https://wa.me/24174215862), by email at selahgabon@gmail.com, or through our official Facebook and Instagram (@selah.gabon) pages linked on the site.',
  },
  {
    id: 'projets-developpes',
    question: 'Which projects has SELAH worked on?',
    answer:
      'Six projects are showcased in our portfolio: MaçonPro Gabon (masonry connection platform in Gabon, currently still in development and not yet 100% functional), Quiz Africa (interactive cultural quiz app), Selah Showdown (online game), Gabon Mots (word-search game), Destina (Christian connection and anonymous exchange app), and ClientHub (SaaS CRM solution for entrepreneurs and small businesses).',
  },
  {
    id: 'technologies-utilisees',
    question: 'Which technologies does SELAH use?',
    answer:
      'Depending on each project’s requirements, SELAH works with React, TypeScript, Tailwind CSS, HTML, CSS, JavaScript, Firebase, Firestore, and Supabase.',
  },
];

export function localizeProject(project: ProjectItem, lang: 'fr' | 'en'): {
  item: ProjectItem;
  categoryLabel: string;
  statusLabel: string;
} {
  if (lang === 'fr') {
    return {
      item: project,
      categoryLabel: project.category,
      statusLabel: project.status,
    };
  }
  const en = EN_PROJECTS_BY_ID[project.id];
  if (!en) {
    return {
      item: project,
      categoryLabel: EN_PROJECT_CATEGORY_LABELS[project.category],
      statusLabel: project.status,
    };
  }
  return {
    item: {
      ...project,
      shortDescription: en.shortDescription,
      problem: en.problem,
      objective: en.objective,
      solution: en.solution,
      highlights: en.highlights,
      technicalNotes: en.technicalNotes,
      currentResult: en.currentResult,
      technologies: en.technologies,
      imageAlt: en.imageAlt,
      visualNotice: en.visualNotice,
      nature: en.nature,
    },
    categoryLabel: EN_PROJECT_CATEGORY_LABELS[project.category],
    statusLabel: en.statusLabel,
  };
}
