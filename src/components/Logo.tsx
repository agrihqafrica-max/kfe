import { Link } from '@/components/Router';
import { useSiteProfile } from '@/lib/siteProfile';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const profile = useSiteProfile();
  const [firstLine, ...restLines] = profile.name.split(' & ');
  const secondLine = restLines.length ? `& ${restLines.join(' & ')}` : '';
  const textColor = variant === 'light' ? 'text-white' : 'text-forest-700';
  const accentColor = variant === 'light' ? 'text-gold-300' : 'text-gold-600';
  const ruleColor = variant === 'light' ? 'bg-gold-300' : 'bg-gold-500';

  return (
    <Link to="/" className={`group flex shrink-0 items-center gap-3 ${className}`} aria-label={`${profile.name} — Home`}>
      <img
        src={profile.logo_url}
        alt={`${profile.name} logo`}
        className="kfe-logo-motion h-12 w-12 shrink-0 rounded-full bg-white object-contain p-0.5 shadow-md ring-2 ring-gold-300/70 sm:h-14 sm:w-14"
      />
      <span className="hidden items-stretch gap-3 sm:flex">
        <span className={`w-[3px] shrink-0 rounded-full ${ruleColor}`} />
        <span className="flex flex-col justify-center gap-1">
          <span className={`font-display whitespace-nowrap text-[15px] font-extrabold leading-none tracking-[-0.01em] ${textColor}`}>
            {firstLine}
          </span>
          {secondLine && (
            <span className={`font-display whitespace-nowrap text-[15px] font-extrabold leading-none tracking-[-0.01em] ${accentColor}`}>
              {secondLine}
            </span>
          )}
        </span>
      </span>
    </Link>
  );
}
