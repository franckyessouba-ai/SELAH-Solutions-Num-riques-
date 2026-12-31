/**
 * Configuration centralisée officielle de SELAH | Solutions Numériques.
 */

export const OFFICIAL_LOGO_URL =
  '/assets/aistudio/file_00000000dbd88210ae179712c0001d65_8dd9f50e.png';

export const WHATSAPP_NUMBER = '24174215862';
export const PHONE_RAW = '074215862';
export const PHONE_DISPLAY = '074 21 58 62';
export const PHONE_E164 = '+24174215862';
export const WHATSAPP_OFFICIAL_URL = 'https://wa.me/24174215862';
export const EMAIL_OFFICIAL = 'selahgabon@gmail.com';
export const EMAIL_MAILTO = 'mailto:selahgabon@gmail.com';
export const FACEBOOK_URL = 'https://www.facebook.com/share/1AqzSVqpiW/';
export const INSTAGRAM_URL =
  'https://www.instagram.com/selah.gabon?cnvx=eGl3ajh6enA2dWZz';

export const COMPANY = {
  brandShort: 'SELAH',
  brandSuffix: 'Solutions Numériques',
  fullName: 'SELAH | Solutions Numériques',
  logoUrl: OFFICIAL_LOGO_URL,
  activity: 'Agence de services numériques',
  city: 'Libreville',
  country: 'Gabon',
  phoneRaw: PHONE_RAW,
  phoneDisplay: PHONE_DISPLAY,
  phoneE164: PHONE_E164,
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappUrl: WHATSAPP_OFFICIAL_URL,
  email: EMAIL_OFFICIAL,
  emailMailto: EMAIL_MAILTO,
  facebookUrl: FACEBOOK_URL,
  instagramUrl: INSTAGRAM_URL,
  slogan: 'Donnons vie à vos ambitions numériques.',
  secondaryLine: 'Des idées aux solutions, nous construisons votre présence digitale.',
  heroTitle: 'Transformez vos idées en solutions numériques.',
  heroDescription:
    'Sites web, applications, identité visuelle et communication digitale : nous concevons des solutions adaptées à vos ambitions et à votre activité, depuis Libreville au Gabon vers toute l’Afrique francophone et l’international.',
  zone: 'Libreville, Gabon · Afrique francophone · International',
  availabilityNote:
    'Échanges directs par téléphone, WhatsApp ou e-mail au Gabon, en Afrique francophone et à l’international.',
  defaultWhatsAppGreeting:
    'Bonjour SELAH | Solutions Numériques, je souhaite discuter d’un projet digital avec vous.',
  audiences: [
    'Entrepreneurs',
    'Commerçants',
    'Artisans',
    'Indépendants',
    'Petites et moyennes entreprises',
    'Associations et organisations',
  ],
  mission:
    'Aider les entreprises, indépendants et organisations à améliorer leur présence numérique, valoriser leur image et développer leurs activités grâce à des solutions digitales accessibles, claires et adaptées à leurs réalités.',
  vision:
    'Rendre le numérique professionnel véritablement accessible aux porteurs de projets au Gabon et en Afrique francophone, avec un niveau d’exigence esthétique et technique constant.',
  heroImage: '/src/assets/images/selah_hero_studio_1798725685270.jpg',
  aboutImage: '/src/assets/images/selah_about_craft_1798725687080.jpg',
} as const;

export const WHY_SELAH = [
  {
    index: '01',
    title: 'Solutions adaptées aux besoins',
    description:
      'Chaque projet part de votre activité réelle, de votre budget et des usages concrets de vos visiteurs — sans fonctionnalités superflues.',
  },
  {
    index: '02',
    title: 'Approche créative',
    description:
      'Des interfaces et des supports visuels pensés pour se démarquer avec justesse, loin des modèles génériques interchangeables.',
  },
  {
    index: '03',
    title: 'Design professionnel',
    description:
      'Une direction artistique cohérente, lisible et soignée sur smartphone, tablette et ordinateur afin d’inspirer confiance dès le premier regard.',
  },
  {
    index: '04',
    title: 'Accompagnement personnalisé',
    description:
      'Un suivi direct et transparent à chaque étape : cadrage du besoin, conception, ajustements et mise en ligne.',
  },
  {
    index: '05',
    title: 'Attention portée à l’expérience utilisateur',
    description:
      'Des parcours fluides, une hiérarchie claire et des actions simples pour que vos visiteurs trouvent immédiatement ce qu’ils cherchent.',
  },
] as const;

export const VALUES = [
  {
    index: '01',
    title: 'Créativité',
    description:
      'Concevoir des identités et des interfaces originales qui servent le fond autant que la forme.',
  },
  {
    index: '02',
    title: 'Innovation',
    description:
      'Employer les outils web modernes de manière pertinente pour répondre à des besoins concrets.',
  },
  {
    index: '03',
    title: 'Professionnalisme',
    description:
      'Tenir une exigence élevée sur la qualité visuelle, la clarté du code et le respect du périmètre convenu.',
  },
  {
    index: '04',
    title: 'Simplicité',
    description:
      'Rendre la technologie compréhensible, facile à prendre en main et directe pour vos clients.',
  },
  {
    index: '05',
    title: 'Adaptabilité',
    description:
      'Ajuster les solutions aux réalités locales, aux connexions mobiles et aux évolutions de votre activité.',
  },
  {
    index: '06',
    title: 'Engagement',
    description:
      'S’investir avec sérieux dans chaque projet, de la première réflexion jusqu’au lancement.',
  },
] as const;

export const WORK_APPROACH = [
  {
    step: '01',
    title: 'Écoute & cadrage',
    description:
      'Nous clarifions votre objectif, votre public, vos contenus disponibles et le périmètre réaliste de la solution.',
  },
  {
    step: '02',
    title: 'Conception & design',
    description:
      'Nous structurons les parcours, l’identité visuelle et les maquettes pour valider l’orientation avant le développement.',
  },
  {
    step: '03',
    title: 'Réalisation & ajustements',
    description:
      'Nous développons le site, l’application ou les supports graphiques avec une priorité absolue à l’affichage mobile et à la fluidité.',
  },
  {
    step: '04',
    title: 'Vérification & mise en ligne',
    description:
      'Nous testons la navigation, les liens, les formulaires et la lisibilité sur différents écrans avant la livraison.',
  },
] as const;

export function getSanitizedWhatsAppNumber(): string {
  return WHATSAPP_NUMBER.replace(/\D/g, '');
}

export function hasWhatsAppNumber(): boolean {
  return getSanitizedWhatsAppNumber().length >= 8;
}

export function buildWhatsAppUrl(message: string): string | null {
  const digits = getSanitizedWhatsAppNumber();
  if (digits.length < 8) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
