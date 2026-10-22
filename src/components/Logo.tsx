import { Link } from '@/components/Router';
import { useSiteProfile } from '@/lib/siteProfile';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const profile = useSiteProfile();
  const textColor = variant === 'light' ? 'text-white' : 'text-forest-700';
  const subColor = variant === 'light' ? 'text-white/70' : 'text-muted-text';

  return (
    <Link to="/" className={`group flex min-w-0 items-center gap-3 ${className}`} aria-label={`${profile.name} — Home`}>
      <img
        src={profile.logo_url}
        alt={`${profile.name} logo`}
        className="kfe-logo-motion h-12 w-12 shrink-0 rounded-full bg-white object-contain p-0.5 shadow-md ring-2 ring-gold-300/70 sm:h-14 sm:w-14"
      />
      <span className="hidden min-w-0 flex-col leading-tight sm:flex sm:w-[205px]">
        <span className={`font-display whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.08em] ${textColor}`}>
          {profile.name}
        </span>
        <span className={`kfe-tagline-motion font-display whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.08em] ${subColor}`}>
          {profile.tagline}
        </span>
      </span>
    </Link>
  );
}
