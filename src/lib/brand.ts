import type { LucideIcon } from 'lucide-react';
import { Facebook, Instagram, Linkedin, Music2, Twitter, Youtube } from 'lucide-react';

export const BRAND = {
  name: 'Kenyan Farmers & Exhibition',
  shortName: 'Kenyan Farmers & Exhibition',
  email: 'info@kenyanfarmersexhibition.org',
  phone: '+254 700 000 000',
  whatsappUrl: 'https://wa.me/254700000000',
  location: 'Embu Town, Embu County, Kenya',
  logoPath: '/Gemini_Generated_Image_65zmdi65zmdi65zm.jpeg',
  schedule: {
    editions: 'July and December',
    headline: 'Two Major Editions Every Year. Six Months of Follow-Up.',
    summary: 'Each edition starts a 180-day results and follow-up cycle.',
  },
} as const;

export interface SocialProfile {
  label: string;
  icon: LucideIcon;
  url: string | null;
}

export const SOCIAL_PROFILES: SocialProfile[] = [
  { label: 'Facebook', icon: Facebook, url: null },
  { label: 'Instagram', icon: Instagram, url: null },
  { label: 'LinkedIn', icon: Linkedin, url: null },
  { label: 'X', icon: Twitter, url: null },
  { label: 'YouTube', icon: Youtube, url: null },
  { label: 'TikTok', icon: Music2, url: null },
];
