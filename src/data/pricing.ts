export interface PricingItem {
  id: string;
  label: string;
  price: string;
  category: 'Identité & visuels' | 'Communication' | 'Sites & solutions';
  serviceRef: 'sites-web' | 'applications' | 'identite-visuelle' | 'communication-digitale';
  note?: string;
}

export const PRICING_ITEMS: PricingItem[] = [
  {
    id: 'mini-affiche',
    label: 'Mini-affiche publicitaire',
    price: 'À partir de 3 000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'pack-3-affiches',
    label: 'Pack de 3 affiches',
    price: '5 000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'logo-simple',
    label: 'Logo simple',
    price: 'À partir de 5 000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'carte-visite-digitale',
    label: 'Carte de visite digitale',
    price: 'À partir de 5 000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'pack-identite-digitale',
    label: 'Pack identité digitale',
    price: '15 000 FCFA',
    category: 'Identité & visuels',
    serviceRef: 'identite-visuelle',
  },
  {
    id: 'config-whatsapp-business',
    label: 'Configuration WhatsApp Business',
    price: 'À partir de 5 000 FCFA',
    category: 'Communication',
    serviceRef: 'communication-digitale',
  },
  {
    id: 'page-presentation',
    label: 'Page de présentation',
    price: 'À partir de 25 000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'catalogue-digital',
    label: 'Catalogue digital',
    price: 'À partir de 35 000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'mini-site-vitrine',
    label: 'Mini-site vitrine',
    price: 'À partir de 50 000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'site-multipage-pro',
    label: 'Site multipage professionnel',
    price: 'À partir de 100 000 FCFA',
    category: 'Sites & solutions',
    serviceRef: 'sites-web',
  },
  {
    id: 'application-specifique',
    label: 'Application ou solution spécifique',
    price: 'Sur devis',
    category: 'Sites & solutions',
    serviceRef: 'applications',
  },
];

export const PRICING_DISCLAIMER =
  'Ces tarifs sont donnés à titre indicatif afin de vous fournir un premier repère. Le prix final dépend de la complexité, des fonctionnalités souhaitées, des contenus à préparer et du périmètre exact de votre projet.';
