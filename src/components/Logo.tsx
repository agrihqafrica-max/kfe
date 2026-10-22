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
        className="h-12 w-12 shrink-0 object-contain mix-blend-multiply sm:h-14 sm:w-14"
      />
      <span className="hidden min-w-0 flex-col leading-tight sm:flex">
        <span className={`font-display text-[15px] font-extrabold tracking-tight ${textColor}`}>
          {profile.name}
        </span>
        <span className={`font-display text-[11px] font-semibold uppercase tracking-[0.14em] ${subColor}`}>
          {profile.tagline}
        </span>
      </span>
    </Link>
  );
}
