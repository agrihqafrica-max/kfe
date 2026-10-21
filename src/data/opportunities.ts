export interface Opportunity {
  id: string;
  title: string;
  type: 'need' | 'offer';
  category: string;
  location: string;
  status: 'Introduction' | 'Discussion' | 'Proposal' | 'Signed' | 'Completed' | 'Investment delivered';
  description: string;
  sample: boolean;
}

export const OPPORTUNITY_CATEGORIES = [
  'Livestock products',
  'Breeding & genetics',
  'Feed & fodder',
  'Equipment & technology',
  'Animal health',
  'Processing & distribution',
  'Finance & investment',
  'Youth enterprise',
];

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: 'S-001',
    title: 'Dairy cooperative seeking reliable feed supplier',
    type: 'need',
    category: 'Feed & fodder',
    location: 'Embu County',
    status: 'Introduction',
    description:
      'A dairy cooperative with approximately 120 members is seeking a reliable supplier of dairy meal and mineral supplements for monthly distribution. Volume and pricing to be discussed with shortlisted suppliers.',
    sample: true,
  },
  {
    id: 'S-002',
    title: 'Feed supplier offering costed dairy ration demonstration',
    type: 'offer',
    category: 'Feed & fodder',
    location: 'Embu County',
    status: 'Discussion',
    description:
      'A registered feed company is offering a costed on-farm demonstration of a dairy ration, with feed cost per litre measured against the farm\u2019s current baseline. Demonstration design and evidence status to be agreed with the programme.',
    sample: true,
  },
  {
    id: 'S-003',
    title: 'Processor seeking consistent milk supply from smallholders',
    type: 'need',
    category: 'Livestock products',
    location: 'Embu County',
    status: 'Introduction',
    description:
      'A milk processor is exploring supply arrangements with organised smallholder groups able to meet basic quality and volume requirements. Cooling and collection logistics to be discussed.',
    sample: true,
  },
  {
    id: 'S-004',
    title: 'Youth enterprise offering AI and breeding services',
    type: 'offer',
    category: 'Breeding & genetics',
    location: 'Embu County',
    status: 'Discussion',
    description:
      'A trained youth service provider is offering artificial insemination and basic breeding advice for dairy cattle and goats. Services provided under supervision of a qualified veterinary partner.',
    sample: true,
  },
  {
    id: 'S-005',
    title: 'County seeking dairy goat breeding stock for smallholders',
    type: 'need',
    category: 'Breeding & genetics',
    location: 'Embu County',
    status: 'Proposal',
    description:
      'A county livestock programme is exploring sourcing of improved dairy goat breeding stock for distribution to organised smallholder groups. Quantities, breeds and verification requirements to be confirmed.',
    sample: true,
  },
  {
    id: 'S-006',
    title: 'Equipment company offering milking system demonstration',
    type: 'offer',
    category: 'Equipment & technology',
    location: 'Embu County',
    status: 'Introduction',
    description:
      'An equipment supplier is offering a demonstration of a small-scale milking and cooling system suitable for cooperatives. Installation requirements, operating costs and maintenance to be documented.',
    sample: true,
  },
  {
    id: 'S-007',
    title: 'Investor exploring youth livestock enterprise pipeline',
    type: 'need',
    category: 'Finance & investment',
    location: 'Multiple counties',
    status: 'Discussion',
    description:
      'An impact-oriented investor is exploring a pipeline of vetted youth livestock enterprises. Engagement is exploratory and does not constitute a commitment to finance any individual enterprise.',
    sample: true,
  },
  {
    id: 'S-008',
    title: 'Veterinary provider offering herd-health screening days',
    type: 'offer',
    category: 'Animal health',
    location: 'Embu County',
    status: 'Introduction',
    description:
      'A veterinary practice is offering herd-health screening days for participating farms, including basic diagnostics and vaccination advice. Scheduling and cost-sharing to be agreed with farmer groups.',
    sample: true,
  },
];
