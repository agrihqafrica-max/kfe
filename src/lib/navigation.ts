export interface NavLink {
  label: string;
  path: string;
  children?: { label: string; path: string; description?: string }[];
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/' },
  { label: 'About KFE', path: '/about' },
  {
    label: 'Events & Gallery',
    path: '/events',
    children: [
      { label: 'Upcoming & Past Events', path: '/events', description: 'Explore event dates, editions and recaps.' },
      { label: 'Event Gallery', path: '/gallery', description: 'Browse photographs and event moments.' },
      { label: 'Videos & Media', path: '/gallery', description: 'Watch and explore KFE event media.' },
    ],
  },
  {
    label: 'Sponsors & Partners',
    path: '/partner',
    children: [
      { label: 'Our Sponsors & Partners', path: '/partner', description: 'Recognise the organisations supporting KFE.' },
      { label: 'Become a Sponsor', path: '/get-involved', description: 'Discuss sponsorship opportunities.' },
      { label: 'Partner With KFE', path: '/partner', description: 'Explore technical and strategic partnerships.' },
    ],
  },
  { label: 'Programmes', path: '/programmes' },
  { label: 'Livestock Systems', path: '/livestock-systems' },
  { label: 'Youth Enterprise', path: '/youth-enterprise' },
  { label: 'Results', path: '/results' },
  { label: 'Contact', path: '/contact' },
];
