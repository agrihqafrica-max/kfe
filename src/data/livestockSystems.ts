import type { LucideIcon } from 'lucide-react';
import { Milk, Beef, Grape, Bird, Drumstick } from 'lucide-react';

export interface LivestockSystem {
  slug: string;
  name: string;
  shortName: string;
  icon: LucideIcon;
  image: string;
  tagline: string;
  overview: string;
  challenges: string[];
  breeding: string;
  feeding: string;
  health: string;
  technology: string;
  business: string;
  markets: string;
  programmes: string[];
}

export const LIVESTOCK_SYSTEMS: LivestockSystem[] = [
  {
    slug: 'dairy-cattle',
    name: 'Dairy Cattle & Milk Production',
    shortName: 'Dairy Cattle',
    icon: Milk,
    image: 'https://images.pexels.com/photos/15835848/pexels-photo-15835848.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    tagline: 'Milk yields, herd genetics, feeding efficiency and milk-market access.',
    overview:
      'Dairy cattle are central to Kenyan smallholder and commercial farming. Improving milk production depends on genetics, feeding, animal health, milk handling and reliable market access \u2014 each measured against the farm\u2019s own conditions.',
    challenges: [
      'Low milk yields per cow relative to genetic potential',
      'Inconsistent feed quality and high concentrate costs',
      'Mastitis, tick-borne diseases and fertility challenges',
      'Milk collection, cooling and reliable buyer access',
    ],
    breeding:
      'Genetic improvement through selected semen, artificial insemination and record-keeping on parentage, lactation and conformation. Breeding decisions should align with the farm\u2019s production system and market.',
    feeding:
      'Forage-based ration supplemented with appropriate concentrates. Fodder production, silage preservation, mineral supplementation and feed cost per litre are key management and economic indicators.',
    health:
      'Routine vaccination, deworming, mastitis prevention, tick-borne disease management and regular veterinary checks. Animal-health records support both productivity and market compliance.',
    technology:
      'Milking equipment, cooling tanks, milk recording systems, farm management apps and basic automation can improve consistency, reduce losses and strengthen records.',
    business:
      'Dairy enterprise profitability depends on cost per litre, reliable offtake, payment terms and herd productivity. The Performance Passport helps connect these factors into a single farm picture.',
    markets:
      'Dairy cooperatives, processors, cooling plants and direct supply arrangements. Market requirements for volume, quality and hygiene shape on-farm investment decisions.',
    programmes: ['Performance Passport', 'Demonstration Lab', 'Opportunities Exchange'],
  },
  {
    slug: 'beef-cattle',
    name: 'Beef Cattle',
    shortName: 'Beef Cattle',
    icon: Beef,
    image: 'https://images.pexels.com/photos/33567124/pexels-photo-33567124.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    tagline: 'Livestock finishing, weight gain, herd productivity and market readiness.',
    overview:
      'Beef cattle production in Kenya ranges from pastoral and ranch systems to structured finishing operations. Profitability depends on breed suitability, feeding, health, weight gain and access to reliable buyers.',
    challenges: [
      'Slow weight gain and long finishing periods',
      'Dry-season feed shortages and pasture degradation',
      'Disease pressure and livestock theft in range systems',
      'Inconsistent market prices and buyer access',
    ],
    breeding:
      'Breed selection for adaptation, growth and carcase quality. Crossbreeding, controlled breeding and record-keeping on birth weights and growth rates support better finishing outcomes.',
    feeding:
      'Pasture management, fodder conservation, supplemental finishing rations and cost per kilogram of weight gain. Feed planning is central to profitable beef enterprises.',
    health:
      'Vaccination, parasite control, deworming and biosecurity. Healthy animals grow faster and convert feed more efficiently.',
    technology:
      'Weighing scales, electronic identification, water points, fencing and basic handling infrastructure improve management and measurement.',
    business:
      'Beef profitability rests on cost of gain, market timing and buyer relationships. The Performance Passport helps record baseline weights and track finishing performance.',
    markets:
      'Butchers, processors, feedlots, auctions and institutional buyers. Market requirements for weight, condition and traceability shape production decisions.',
    programmes: ['Performance Passport', 'Demonstration Lab', 'Opportunities Exchange'],
  },
  {
    slug: 'dairy-goats',
    name: 'Dairy Goats',
    shortName: 'Dairy Goats',
    icon: Grape,
    image: 'https://images.pexels.com/photos/30372866/pexels-photo-30372866.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    tagline: 'Goat milk production, herd health and enterprise opportunity for smallholders.',
    overview:
      'Dairy goats offer a practical entry point for smallholders and youth enterprises, with lower land and capital requirements than cattle. Improving production depends on breeding, feeding, health and organised milk market access.',
    challenges: [
      'Low milk yields from unimproved genetics',
      'Limited access to quality breeding stock',
      'Pneumonia, parasites and kidding complications',
      'Informal goat-milk markets and limited processing',
    ],
    breeding:
      'Selection for milk production, kidding ease and adaptability. Controlled breeding, record-keeping and access to improved bucks or AI support herd improvement.',
    feeding:
      'Good-quality forage, browses and balanced concentrates. Mineral supplementation and clean water are essential for milk production and kid growth.',
    health:
      'Vaccination, deworming, hoof trimming and respiratory disease prevention. Close management of kidding improves kid survival and herd productivity.',
    technology:
      'Simple milking hygiene, milk recording, basic housing and kid-creep systems improve productivity and product quality.',
    business:
      'Dairy goats suit small-scale and youth enterprises. The Youth Launchpad supports business models around breeding stock, milk and kid sales.',
    markets:
      'Local demand for goat milk, breeding stock and meat. Organised collection and processing can open more reliable markets.',
    programmes: ['Performance Passport', 'Youth Launchpad', 'Opportunities Exchange'],
  },
  {
    slug: 'poultry',
    name: 'Poultry',
    shortName: 'Poultry',
    icon: Bird,
    image: 'https://images.pexels.com/photos/3049057/pexels-photo-3049057.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    tagline: 'Layer and broiler systems, flock performance and fast enterprise entry.',
    overview:
      'Poultry production is one of the most accessible livestock enterprises in Kenya, particularly for young entrepreneurs. Layers, broilers and improved dual-purpose systems each have distinct management, cost and market profiles.',
    challenges: [
      'High feed costs as a share of total cost',
      'Disease pressure: Newcastle, coccidiosis and respiratory infections',
      'Mortality and flock performance variability',
      'Price volatility for eggs and broilers',
    ],
    breeding:
      'Choice of commercial layer or broiler strains versus improved dual-purpose breeds. Day-old chick sourcing, vaccination and breed selection shape flock performance.',
    feeding:
      'Feed quality and cost are the largest determinants of profitability. Ration formulation, feed conversion and feed management are critical skills.',
    health:
      'Vaccination schedules, biosecurity, coccidiosis control and respiratory disease management. Flock health directly determines mortality and output.',
    technology:
      'Low-cost housing, automatic drinkers and feeders, lighting and simple recording tools improve management and reduce labour.',
    business:
      'Poultry is a fast-cycle enterprise suited to youth. The Youth Launchpad supports business planning around layers, broilers and flock-support services.',
    markets:
      'Eggs and broilers sell into local markets, hotels, schools and aggregators. Reliable offtake and timing of cycles to demand are key.',
    programmes: ['Youth Launchpad', 'Demonstration Lab', 'Opportunities Exchange'],
  },
  {
    slug: 'pigs',
    name: 'Pigs',
    shortName: 'Pigs',
    icon: Drumstick,
    image: 'https://images.pexels.com/photos/13347782/pexels-photo-13347782.jpeg?auto=compress&cs=tinysrgb&h=800&w=1200',
    tagline: 'Pig production, cost management and growing market demand.',
    overview:
      'Pig production is a growing enterprise in Kenya, driven by rising demand for pork. Success depends on breed choice, feeding, health, reproduction and access to reliable buyers and processors.',
    challenges: [
      'High feed costs and feed conversion inefficiency',
      'Disease: African swine fever, parasites and reproductive issues',
      'Limited access to quality breeding stock',
      'Inconsistent buyer and processor relationships',
    ],
    breeding:
      'Selection for growth rate, litter size and mothering ability. Crossbreeding and record-keeping on litter performance support herd improvement.',
    feeding:
      'Balanced rations based on locally available feedstuffs. Feed cost per kilogram of live weight gain is the core economic indicator.',
    health:
      'Biosecurity, vaccination, parasite control and reproductive health management. African swine fever prevention is critical.',
    technology:
      'Housing, waste management, feeding and watering systems and simple records improve productivity and reduce losses.',
    business:
      'Pig production suits focused youth and smallholder enterprises. The Youth Launchpad supports business models around breeding, finishing and services.',
    markets:
      'Butchers, processors, hotels and direct buyers. Consistent supply and meeting buyer specifications build long-term relationships.',
    programmes: ['Youth Launchpad', 'Performance Passport', 'Opportunities Exchange'],
  },
];
