import type { LucideIcon } from 'lucide-react';
import { BookOpenCheck, Rocket, FlaskConical, ArrowLeftRight, ChartLine as LineChart, ClipboardCheck, Lightbulb, Handshake, TrendingUp } from 'lucide-react';

export interface ProgrammeStep {
  title: string;
  description: string;
}

export interface ProgrammeLink {
  label: string;
  to: string;
}

export interface Programme {
  slug: string;
  number: string;
  shortName: string;
  headline: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  image: string;
  accentClass: string;
  steps: ProgrammeStep[];
  ctaPrimary: { label: string; to: string };
  ctaSecondary?: { label: string; to: string };
  ctaTertiary?: { label: string; to: string };
  linkedProgrammes: ProgrammeLink[];
  keyPoints: string[];
}

export const PROGRAMMES: Programme[] = [
  {
    slug: 'performance-passport',
    number: '01',
    shortName: 'Performance Passport',
    headline: 'Connect Genetics to Real Farm Performance.',
    tagline: 'A structured farm record that links breeding, health, feeding and production to measurable improvement.',
    description:
      'A structured approach to understanding each participating farm\u2019s livestock, production practices, challenges and improvement goals, then connecting farmers to appropriate technical services and tracking subsequent progress. The programme connects information about breeding and genetics, animal health, nutrition, feeding costs, livestock management, production records and market requirements.',
    icon: BookOpenCheck,
    image: 'https://images.pexels.com/photos/15835848/pexels-photo-15835848.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    accentClass: 'forest',
    steps: [
      { title: 'Establish the starting position', description: 'Record the farm\u2019s current livestock, resources, management practices and production baseline.' },
      { title: 'Record priorities', description: 'Document production and business goals alongside known challenges and constraints.' },
      { title: 'Identify opportunities', description: 'Work with qualified specialists to identify realistic improvement areas for the specific farm.' },
      { title: 'Connect to services', description: 'Link the farmer to appropriate breeding, health, feeding or technology service providers.' },
      { title: 'Follow up and document', description: 'Track implementation, record results and learn from what changes over time.' },
    ],
    ctaPrimary: { label: 'Explore the Performance Passport', to: '/programmes/performance-passport' },
    ctaSecondary: { label: 'Register your farm', to: '/get-involved' },
    linkedProgrammes: [
      { label: 'Demonstration Lab', to: '/programmes/demonstration-lab' },
      { label: 'Results Ledger', to: '/programmes/results-ledger' },
    ],
    keyPoints: [
      'Species-specific measurement \u2014 not one-size-fits-all',
      'Connects breeding, health, nutrition and production data',
      'A programme record, not an official genetic certificate',
      'Private farm data is protected and consent-based',
    ],
  },
  {
    slug: 'youth-launchpad',
    number: '02',
    shortName: 'Youth Enterprise Launchpad',
    headline: 'Turn Youth Potential Into Livestock Businesses.',
    tagline: 'A practical enterprise programme that prepares young people to build viable livestock businesses and services.',
    description:
      'A practical enterprise-development programme that identifies livestock-sector opportunities and prepares young people to establish viable businesses, provide services and create employment across the livestock value chain.',
    icon: Rocket,
    image: 'https://images.pexels.com/photos/17749451/pexels-photo-17749451.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    accentClass: 'gold',
    steps: [
      { title: 'Discover a market need', description: 'Identify a real demand in the local livestock sector that a business could meet.' },
      { title: 'Develop a business concept', description: 'Shape the idea into a practical, costed business proposal with a clear customer.' },
      { title: 'Validate customers and costs', description: 'Test assumptions about demand, pricing, inputs and operating costs.' },
      { title: 'Connect to mentors and providers', description: 'Link up with experienced mentors and relevant service or input providers.' },
      { title: 'Explore financing pathways', description: 'Learn about eligible financing or support options \u2014 where they genuinely exist.' },
      { title: 'Launch and follow up', description: 'Start the business and receive follow-up support to track progress and solve problems.' },
    ],
    ctaPrimary: { label: 'Apply for the Youth Programme', to: '/get-involved' },
    ctaSecondary: { label: 'Become a Youth Enterprise Mentor', to: '/partner' },
    ctaTertiary: { label: 'Support a Young Livestock Entrepreneur', to: '/partner' },
    linkedProgrammes: [
      { label: 'Opportunities Exchange', to: '/programmes/opportunities-exchange' },
      { label: 'Results Ledger', to: '/programmes/results-ledger' },
    ],
    keyPoints: [
      'Fodder, feed, breeding, dairy, poultry, pigs, processing and more',
      'Mentor-supported, not classroom-only',
      'No promises of financing or guaranteed success',
      'Followed up to track real business outcomes',
    ],
  },
  {
    slug: 'demonstration-lab',
    number: '03',
    shortName: 'Demonstration Lab',
    headline: 'See What Works. Understand the Cost. Make Better Decisions.',
    tagline: 'A practical demonstration programme where farmers compare products, technologies and methods against clear objectives and evidence.',
    description:
      'A practical demonstration programme where farmers can learn about and compare livestock products, technologies and production methods against clearly stated objectives, costs and available evidence \u2014 distinguishing supplier claims from independently verified findings.',
    icon: FlaskConical,
    image: 'https://images.pexels.com/photos/16678079/pexels-photo-16678079.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    accentClass: 'navy',
    steps: [
      { title: 'Define the challenge', description: 'State the production or business problem a demonstration will address.' },
      { title: 'Identify the solution', description: 'Select the product, technology or method to be demonstrated.' },
      { title: 'Set the method', description: 'Agree how the demonstration will run, what will be measured, and at what cost.' },
      { title: 'Run and record', description: 'Conduct the demonstration and document conditions, inputs and observations.' },
      { title: 'Share and follow up', description: 'Publish results with clear evidence status and track adoption by participating farmers.' },
    ],
    ctaPrimary: { label: 'Explore Demonstrations', to: '/programmes/demonstration-lab' },
    ctaSecondary: { label: 'Submit a Solution', to: '/get-involved' },
    linkedProgrammes: [
      { label: 'Performance Passport', to: '/programmes/performance-passport' },
      { label: 'Opportunities Exchange', to: '/programmes/opportunities-exchange' },
    ],
    keyPoints: [
      'Feed, fodder, breeding, health, housing, milking, cooling, automation',
      'Clear distinction between claims, trials and verified findings',
      'Cost and operating requirements stated where confirmed',
      'No fabricated results \u2014 honest about limitations',
    ],
  },
  {
    slug: 'opportunities-exchange',
    number: '04',
    shortName: 'Deals & Opportunities Exchange',
    headline: 'Connect Demand to the Right Solutions and Markets.',
    tagline: 'A structured commercial-matching programme connecting buyers, farmers, cooperatives, suppliers, technology and finance.',
    description:
      'A structured commercial-matching programme connecting farmers, cooperatives, buyers, processors, input suppliers, equipment businesses, service providers, technology companies and financing institutions \u2014 with transparent commercial status at every stage.',
    icon: ArrowLeftRight,
    image: 'https://images.pexels.com/photos/9956725/pexels-photo-9956725.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    accentClass: 'forest',
    steps: [
      { title: 'Submit a need or offer', description: 'A farmer, cooperative, buyer or supplier posts what they need or what they can provide.' },
      { title: 'Review and verification', description: 'Submissions are reviewed and verified before being listed.' },
      { title: 'Match suitable parties', description: 'The programme identifies potentially suitable matches based on category and requirements.' },
      { title: 'Arrange a meeting', description: 'Interested parties are introduced and connected to discuss specifics.' },
      { title: 'Record next steps', description: 'The outcome of each introduction is recorded \u2014 from discussion to signed agreement.' },
      { title: 'Follow up on the outcome', description: 'Track whether connections result in completed transactions or investments.' },
    ],
    ctaPrimary: { label: 'Find a Solution', to: '/programmes/opportunities-exchange' },
    ctaSecondary: { label: 'List an Opportunity', to: '/get-involved' },
    ctaTertiary: { label: 'Register as a Provider', to: '/get-involved' },
    linkedProgrammes: [
      { label: 'Performance Passport', to: '/programmes/performance-passport' },
      { label: 'Results Ledger', to: '/programmes/results-ledger' },
    ],
    keyPoints: [
      'Two-sided: sector needs and sector offers',
      'Categories, search and filtering',
      'Commercial status tracked at every stage',
      'Sample listings clearly labelled until live records exist',
    ],
  },
  {
    slug: 'results-ledger',
    number: '05',
    shortName: '180-Day Results Ledger',
    headline: 'The Exhibition Ends. The Follow-Up Continues.',
    tagline: 'A monitoring and learning programme that follows participants after each county event and documents measurable changes.',
    description:
      'A monitoring and learning programme that follows participating farmers, young entrepreneurs and commercial connections after each county event, documenting implementation, barriers and measurable changes at defined milestones \u2014 from baseline to 180 days and beyond.',
    icon: LineChart,
    image: 'https://images.pexels.com/photos/33567125/pexels-photo-33567125.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    accentClass: 'navy',
    steps: [
      { title: 'Before the event', description: 'Baseline assessment and identified needs recorded for each participant.' },
      { title: 'Day 30', description: 'Service delivery, initial implementation and referrals tracked.' },
      { title: 'Day 90', description: 'Adoption, active businesses and early performance indicators reviewed.' },
      { title: 'Day 180', description: 'Enterprise and commercial outcomes, production changes and lessons learned documented.' },
      { title: 'Beyond 180 days', description: 'Longer-term breeding and biological results tracked where relevant.' },
    ],
    ctaPrimary: { label: 'View County Results', to: '/results' },
    ctaSecondary: { label: 'How We Measure Impact', to: '/results' },
    linkedProgrammes: [
      { label: 'Performance Passport', to: '/programmes/performance-passport' },
      { label: 'Youth Launchpad', to: '/programmes/youth-launchpad' },
    ],
    keyPoints: [
      'Five milestone timeline: baseline to beyond 180 days',
      'Metrics: adoption, enterprises, agreements, jobs, production changes',
      'Self-reported information distinguished from verified results',
      'Honest empty state until verified pilot data exists',
    ],
  },
];

export const CONNECT_STEPS = [
  { verb: 'Diagnose', icon: ClipboardCheck, description: 'Diagnose the needs of farmers and livestock businesses.' },
  { verb: 'Develop', icon: Lightbulb, description: 'Develop practical improvement plans and youth enterprise pathways.' },
  { verb: 'Demonstrate', icon: FlaskConical, description: 'Demonstrate appropriate solutions with clear evidence.' },
  { verb: 'Connect', icon: Handshake, description: 'Connect participants to service providers, buyers and opportunities.' },
  { verb: 'Verify', icon: TrendingUp, description: 'Verify follow-through and learn from results.' },
];

export interface CountyEvent {
  title: string;
  date: string;
  time: string;
  venue: string;
  county: string;
  theme: string;
  status: string;
  confirmed: boolean;
}

export const EMBU_EVENT: CountyEvent = {
  title: 'Embu Agricultural & Livestock Exhibition 2026',
  date: 'Friday, 18 December 2026',
  time: '9:00 AM – 4:00 PM',
  venue: 'Karau Grounds, Embu Town',
  county: 'Embu County',
  theme: 'Empowering Farmers Through Knowledge, Innovation and Showcasing.',
  status: 'Confirmed',
  confirmed: true,
};

export const NAKURU_EVENT: CountyEvent = {
  title: 'Nakuru Agricultural & Livestock Exhibition 2027',
  date: 'Friday, 18 June 2027',
  time: '9:00 AM – 4:00 PM',
  venue: 'Nakuru County — venue to be announced',
  county: 'Nakuru County',
  theme: 'Empowering Farmers Through Knowledge, Innovation and Showcasing.',
  status: 'Date announced',
  confirmed: true,
};

export const MURANGA_EVENT: CountyEvent = {
  title: "Murang'a Agricultural & Livestock Exhibition 2027",
  date: 'Friday, 17 December 2027',
  time: '9:00 AM – 4:00 PM',
  venue: "Murang'a County — venue to be announced",
  county: "Murang'a County",
  theme: 'Empowering Farmers Through Knowledge, Innovation and Showcasing.',
  status: 'Date announced',
  confirmed: true,
};

export const COUNTY_EVENTS = [EMBU_EVENT, NAKURU_EVENT, MURANGA_EVENT];
