import type { FooterColumn, NavItem } from '../types/site.ts';

export const PHONE_DISPLAY = '855-776-6355';
export const PHONE_HREF = 'tel:+18557766355';

/** Every route in one place, so links never drift from the router. */
export const ROUTES = {
  home: '/',
  features: '/features',
  feature: (slug: string) => `/features/${slug}`,
  whyRye: '/why-rye',
  switching: '/switching',
  customers: '/customers',
  resources: '/resources',
  demo: '/demo',
  privacy: '/privacy-policy',
  terms: '/legal',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Features', to: ROUTES.features },
  { label: 'Why Rye', to: ROUTES.whyRye },
  { label: 'Switching', to: ROUTES.switching },
  { label: 'Customers', to: ROUTES.customers },
  { label: 'Resources', to: ROUTES.resources },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Features',
    links: [
      { label: 'All features', to: ROUTES.features },
      { label: 'Case breaking', to: ROUTES.feature('case-breaking') },
      { label: 'Dual pricing', to: ROUTES.feature('dual-pricing') },
      { label: 'AI receiving', to: ROUTES.feature('ai-receiving') },
      { label: 'Integrated payments', to: ROUTES.feature('integrated-payments') },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Why Rye', to: ROUTES.whyRye },
      { label: 'Customers', to: ROUTES.customers },
      { label: 'Switching to Rye', to: ROUTES.switching },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', to: ROUTES.resources },
      { label: 'Guides and blog', to: ROUTES.resources },
      { label: 'Support', to: ROUTES.resources },
      { label: 'Book a demo', to: ROUTES.demo },
    ],
  },
];

export const TAGLINE = 'The liquor store POS built for independent owners.';
