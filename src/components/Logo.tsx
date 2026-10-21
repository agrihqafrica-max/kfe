import { Link } from '@/components/Router';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-forest-700';
  const subColor = variant === 'light' ? 'text-white/70' : 'text-muted-text';

  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`} aria-label="Kenyan Farmers Exhibition — Home">
      <EmblemMark className="h-11 w-11 shrink-0 transition-transform duration-300 group-hover:scale-105" />
      <span className="flex flex-col leading-tight">
        <span className={`font-display text-[15px] font-extrabold tracking-tight ${textColor}`}>
          Kenyan Farmers
        </span>
        <span className={`font-display text-[11px] font-semibold uppercase tracking-[0.16em] ${subColor}`}>
          Exhibition
        </span>
      </span>
    </Link>
  );
}

export function EmblemMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Kenyan Farmers Exhibition emblem">
      <defs>
        <linearGradient id="emblem-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#073A2B" />
          <stop offset="100%" stopColor="#031F16" />
        </linearGradient>
        <linearGradient id="emblem-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFD08A" />
          <stop offset="100%" stopColor="#D4A736" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#emblem-bg)" />
      <path
        d="M32 11L45 19.5V36.5C45 43.8 39 49.2 32 53C25 49.2 19 43.8 19 36.5V19.5L32 11Z"
        fill="url(#emblem-gold)"
        stroke="#E6B943"
        strokeWidth="0.5"
      />
      <path
        d="M25 36l4.5 4.5L39 31"
        stroke="#064B35"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="32" cy="32" r="22" fill="none" stroke="#E6B943" strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}
