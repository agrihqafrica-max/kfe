import { useEffect, useState } from 'react';
import type { ComponentType } from 'react';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { TikTokLogo, XLogo } from '@/components/SocialLogos';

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
  email: 'info@kfe.co.ke',
  phone: '+254184227781',
  location: 'Embu Town, Embu County, Kenya',
  whatsapp_url: 'https://wa.me/254184227781',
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
  icon: ComponentType<{ className?: string }>;
  url: string;
  hoverClass: string;
}

export function getSocialProfiles(profile: SiteProfile): SiteSocialProfile[] {
  const all: { label: string; icon: ComponentType<{ className?: string }>; url: string | null; hoverClass: string }[] = [
    { label: 'Facebook', icon: Facebook, url: profile.facebook_url, hoverClass: 'hover:bg-[#1877f2] hover:border-[#1877f2] hover:text-white' },
    { label: 'Instagram', icon: Instagram, url: profile.instagram_url, hoverClass: 'hover:bg-[#e1306c] hover:border-[#e1306c] hover:text-white' },
    { label: 'LinkedIn', icon: Linkedin, url: profile.linkedin_url, hoverClass: 'hover:bg-[#0a66c2] hover:border-[#0a66c2] hover:text-white' },
    { label: 'X', icon: XLogo, url: profile.x_url, hoverClass: 'hover:bg-black hover:border-black hover:text-white' },
    { label: 'YouTube', icon: Youtube, url: profile.youtube_url, hoverClass: 'hover:bg-[#ff0000] hover:border-[#ff0000] hover:text-white' },
    { label: 'TikTok', icon: TikTokLogo, url: profile.tiktok_url, hoverClass: 'hover:bg-black hover:border-black hover:text-white' },
  ];
  return all.filter((p): p is SiteSocialProfile => Boolean(p.url));
}
