import { EMAIL_MAILTO, EMAIL_OFFICIAL, FACEBOOK_URL, INSTAGRAM_URL } from './company';

/**
 * Canaux officiels confirmés de SELAH | Solutions Numériques.
 */

export interface SocialLinkConfig {
  id: 'email' | 'facebook' | 'instagram' | 'linkedin';
  label: string;
  handle: string;
  url: string;
  pendingLabel: string;
  external?: boolean;
}

export const SOCIAL_LINKS: SocialLinkConfig[] = [
  {
    id: 'email',
    label: 'E-mail professionnel',
    handle: EMAIL_OFFICIAL,
    url: EMAIL_MAILTO,
    pendingLabel: 'Non communiqué',
    external: false,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'SELAH | Solutions Numériques',
    url: FACEBOOK_URL,
    pendingLabel: 'Prochainement',
    external: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@selah.gabon',
    url: INSTAGRAM_URL,
    pendingLabel: 'Prochainement',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: '',
    url: '',
    pendingLabel: 'À ajouter ultérieurement',
    external: true,
  },
];

export function getActiveSocialLinks(): SocialLinkConfig[] {
  return SOCIAL_LINKS.filter((item) => item.url.trim().length > 0);
}

export function getActiveSocialProfilesOnly(): SocialLinkConfig[] {
  return SOCIAL_LINKS.filter(
    (item) =>
      (item.id === 'facebook' || item.id === 'instagram' || item.id === 'linkedin') &&
      item.url.trim().length > 0
  );
}
