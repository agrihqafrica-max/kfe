export interface NavLink {
  label: string;
  path: string;
  children?: { label: string; path: string; description?: string }[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About KFE', path: '/about' },
  {
    label: 'Five Programmes',
    path: '/programmes',
    children: [
      {
        label: 'Livestock Performance Passport',
        path: '/programmes/performance-passport',
        description: 'Connect genetics to real farm performance.',
      },
      {
        label: 'Youth Livestock Enterprise Launchpad',
        path: '/programmes/youth-launchpad',
        description: 'Turn youth potential into livestock businesses.',
      },
      {
        label: 'Proof-before-Promotion Demonstration Lab',
        path: '/programmes/demonstration-lab',
        description: 'See what works. Understand the cost.',
      },
      {
        label: 'Livestock Deals & Opportunities Exchange',
        path: '/programmes/opportunities-exchange',
        description: 'Connect demand to the right solutions and markets.',
      },
      {
        label: '180-Day County Livestock Results Ledger',
        path: '/programmes/results-ledger',
        description: 'The exhibition ends. The follow-up continues.',
      },
    ],
  },
  {
    label: 'Livestock Systems',
    path: '/livestock-systems',
    children: [
      { label: 'Dairy Cattle & Milk', path: '/livestock-systems/dairy-cattle', description: 'Milk production and herd performance.' },
      { label: 'Beef Cattle', path: '/livestock-systems/beef-cattle', description: 'Livestock finishing and market readiness.' },
      { label: 'Dairy Goats', path: '/livestock-systems/dairy-goats', description: 'Goat milk production and herd health.' },
      { label: 'Poultry', path: '/livestock-systems/poultry', description: 'Layer and broiler production systems.' },
      { label: 'Pigs', path: '/livestock-systems/pigs', description: 'Pig production and cost management.' },
    ],
  },
  { label: 'Youth Enterprise', path: '/youth-enterprise' },
  { label: 'Events', path: '/events' },
  { label: 'Results', path: '/results' },
  { label: 'Partner With Us', path: '/partner' },
];
