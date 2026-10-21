import type { LucideIcon } from 'lucide-react';
import {
  Building2,
  FlaskConical,
  GraduationCap,
  Stethoscope,
  Wheat,
  Cpu,
  Factory,
  Banknote,
  Globe2,
  Users,
} from 'lucide-react';

export interface PartnerCategory {
  name: string;
  role: string;
  pathway: string;
  icon: LucideIcon;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    name: 'County governments',
    role: 'Host county editions, connect livestock challenges to solutions, and support follow-up within the county.',
    pathway: 'Co-host an exhibition edition and align programme activities with county livestock priorities.',
    icon: Building2,
  },
  {
    name: 'Livestock research & genetics institutions',
    role: 'Provide evidence, breeding expertise and technical input for diagnostics and demonstrations.',
    pathway: 'Contribute technical knowledge and support programme verification.',
    icon: FlaskConical,
  },
  {
    name: 'Universities & training institutions',
    role: 'Connect students, research and curricula to real livestock enterprise and field learning.',
    pathway: 'Place students, mentor youth enterprises and co-develop training content.',
    icon: GraduationCap,
  },
  {
    name: 'Veterinary & animal-health providers',
    role: 'Deliver health services, diagnostics and technical support to participating farms.',
    pathway: 'Register as a service provider and support Performance Passport assessments.',
    icon: Stethoscope,
  },
  {
    name: 'Feed & nutrition businesses',
    role: 'Supply feed, fodder and nutrition expertise, and participate in costed demonstrations.',
    pathway: 'Submit products for demonstration and register as a feed supplier.',
    icon: Wheat,
  },
  {
    name: 'Technology & equipment companies',
    role: 'Provide technologies for milking, cooling, recording, housing and farm automation.',
    pathway: 'Demonstrate equipment under real conditions and register as a provider.',
    icon: Cpu,
  },
  {
    name: 'Processors & buyers',
    role: 'Create reliable market access for milk, beef, eggs and other livestock products.',
    pathway: 'Post buyer requirements and connect with farmers through the Opportunities Exchange.',
    icon: Factory,
  },
  {
    name: 'Finance providers & investors',
    role: 'Support eligible enterprises with appropriate financing or investment pathways.',
    pathway: 'Engage with vetted youth and livestock enterprises through the programme.',
    icon: Banknote,
  },
  {
    name: 'Development organisations',
    role: 'Support programme reach, learning and impact measurement across counties.',
    pathway: 'Co-fund county editions or support the 180-Day Results Ledger.',
    icon: Globe2,
  },
  {
    name: 'Youth enterprise & cooperative organisations',
    role: 'Mobilise young entrepreneurs and cooperatives to participate and benefit.',
    pathway: 'Nominate youth participants and cooperatives for programme activities.',
    icon: Users,
  },
];

export interface YouthOpportunity {
  title: string;
  description: string;
}

export const YOUTH_OPPORTUNITIES: YouthOpportunity[] = [
  { title: 'Fodder production & silage services', description: 'Produce, conserve and sell fodder and silage to dairy and beef farmers.' },
  { title: 'Feed distribution & nutrition services', description: 'Distribute quality feed and offer basic ration advice to nearby farms.' },
  { title: 'Poultry production & flock-support', description: 'Run layer or broiler enterprises or provide vaccination and brooding services.' },
  { title: 'Breeding & artificial insemination', description: 'Train as a qualified AI or breeding service provider for cattle and goats.' },
  { title: 'Dairy collection, cooling & transport', description: 'Operate milk collection or transport links between farms and buyers.' },
  { title: 'Livestock equipment installation & maintenance', description: 'Install and maintain milking, cooling, housing and water systems.' },
  { title: 'Digital farm records & livestock data', description: 'Offer farm record-keeping and data services using mobile tools.' },
  { title: 'Goat, pig & beef enterprises', description: 'Build focused livestock enterprises around local market demand.' },
  { title: 'Processing, distribution & market linkage', description: 'Add value through processing, distribution and connecting buyers to producers.' },
];
