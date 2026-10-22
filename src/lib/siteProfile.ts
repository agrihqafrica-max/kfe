import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Facebook, Instagram, Linkedin, Music2, Twitter, Youtube } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export interface SiteProfile {
  id: string;
  name: string;
  short_name: string;
  tagline: string;
  about: string;
  vision: string;
  mission: string;
  email: string;
  phone: string;
  location: string;
  whatsapp_url: string;
  logo_url: string;
  facebook_url: string | null;
  instagram_url: string | null;
  linkedin_url: string | null;
  x_url: string | null;
  youtube_url: string | null;
  tiktok_url: string | null;
  updated_at: string;
}

export const DEFAULT_PROFILE: SiteProfile = {
  id: '',
  name: 'Kenyan Farmers & Exhibition',
  short_name: 'KFE',
  tagline: 'Empowering the Nation’s Farmer',
  about: 'Kenyan Farmers & Exhibition connects farmers, exhibitors, young entrepreneurs, buyers, experts and institutions around practical agricultural and livestock opportunities.',
  vision: 'A thriving agricultural sector where every farmer can access knowledge, opportunity, markets and practical support to grow.',
  mission: 'To convene useful exhibitions, connect the agricultural ecosystem and follow progress beyond the event day.',
  email: 'info@kenyanfarmersexhibition.org',
  phone: '0700000000',
  location: 'Embu Town, Embu County, Kenya',
  whatsapp_url: 'https://wa.me/254700000000',
  logo_url: '/images/KFE_logo.jpeg',
  facebook_url: null,
  instagram_url: null,
  linkedin_url: null,
  x_url: null,
  youtube_url: null,
  tiktok_url: null,
  updated_at: '',
};

export function useSiteProfile() {
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    if (!supabase) return;
    supabase.from('site_profile').select('*').limit(1).maybeSingle().then(({ data }) => {
      if (data) setProfile(data as SiteProfile);
    });
  }, []);

  return profile;
}

export interface SiteSocialProfile {
  label: string;
  icon: LucideIcon;
  url: string | null;
}

export function getSocialProfiles(profile: SiteProfile): SiteSocialProfile[] {
  return [
    { label: 'Facebook', icon: Facebook, url: profile.facebook_url },
    { label: 'Instagram', icon: Instagram, url: profile.instagram_url },
    { label: 'LinkedIn', icon: Linkedin, url: profile.linkedin_url },
    { label: 'X', icon: Twitter, url: profile.x_url },
    { label: 'YouTube', icon: Youtube, url: profile.youtube_url },
    { label: 'TikTok', icon: Music2, url: profile.tiktok_url },
  ];
}
