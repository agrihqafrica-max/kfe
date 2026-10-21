import { Link } from '@/components/Router';
import { BRAND } from '@/lib/brand';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-forest-700';
  const subColor = variant === 'light' ? 'text-white/70' : 'text-muted-text';

  return (
    <Link to="/" className={`group flex min-w-0 items-center gap-3 ${className}`} aria-label={`${BRAND.name} — Home`}>
      <img
        src={BRAND.logoPath}
        alt={`${BRAND.name} logo`}
        className="h-12 w-12 shrink-0 rounded-full object-contain sm:h-14 sm:w-14"
      />
      <span className="hidden min-w-0 flex-col leading-tight sm:flex">
        <span className={`font-display text-[15px] font-extrabold tracking-tight ${textColor}`}>
          Kenyan Farmers &amp;
        </span>
        <span className={`font-display text-[11px] font-semibold uppercase tracking-[0.14em] ${subColor}`}>
          Exhibition
        </span>
      </span>
    </Link>
  );
}
