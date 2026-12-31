/**
 * Configuration SEO, indexation et préparation à la mesure d'audience.
 * Ne pas inventer de codes de vérification ni d'URL finale tant qu'ils ne sont pas confirmés.
 */

export const SEO_CONFIG = {
  /**
   * URL canonique publique officielle (sans slash final).
   * Renseignez votre domaine définitif (ex: "https://selah-numerique.ga") après déploiement Vercel.
   * Tant que cette valeur est vide, l'origine courante du navigateur est utilisée côté client.
   */
  siteUrl: '',
  defaultTitle:
    'SELAH | Solutions Numériques — Agence numérique à Libreville, Gabon',
  defaultDescription:
    'Agence numérique à Libreville (Gabon) : création de sites web, applications web, identité visuelle, design graphique et communication digitale en Afrique francophone.',
  locale: 'fr_FR',
  /**
   * Identifiants gratuits de vérification de propriété — à remplir une fois générés.
   */
  verification: {
    googleSearchConsole: '', // Meta content pour google-site-verification
    bingWebmasterTools: '', // Meta content pour msvalidate.01
  },
  /**
   * Futur outil d'analyse de trafic respectueux de la vie privée (ex: Plausible, Umami).
   */
  analytics: {
    provider: '', // "plausible" | "umami" | ""
    scriptUrl: '',
    siteId: '',
  },
} as const;

export function resolveCanonicalUrl(pathname: string): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (SEO_CONFIG.siteUrl.trim().length > 0) {
    return `${SEO_CONFIG.siteUrl.replace(/\/$/, '')}${cleanPath}`;
  }
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${cleanPath}`;
  }
  return cleanPath;
}
