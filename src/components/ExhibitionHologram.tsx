import { useId } from 'react';
import { Building2, CircleDot, Sprout, Users } from 'lucide-react';

export function ExhibitionHologram() {
  const id = useId().replace(/:/g, '');

  return (
    <div className="hologram relative hidden h-12 w-36 shrink-0 overflow-hidden sm:block" aria-label="Illustration of connected farmers, livestock and exhibition stands">
      <div className="absolute inset-x-2 top-1/2 h-px bg-gold-300/40" />
      <div className="absolute left-4 top-2 h-7 w-7 rounded-full border border-gold-300/40 bg-gold-300/10" />
      <div className="absolute left-4 top-2 h-7 w-7 animate-pulse rounded-full border border-gold-300/60" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 144 48" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-line`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#E6B943" stopOpacity="0" />
            <stop offset="0.45" stopColor="#E6B943" stopOpacity="0.8" />
            <stop offset="1" stopColor="#9CC0AC" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M19 17C43 17 45 34 71 30C93 27 103 12 126 18" stroke={`url(#${id}-line)`} strokeWidth="1" strokeDasharray="3 3" />
        <path d="M28 36C50 30 71 37 93 31C111 26 117 25 133 32" stroke={`url(#${id}-line)`} strokeWidth="1" strokeDasharray="2 4" />
      </svg>
      <div className="absolute right-2 top-3 flex h-7 w-7 items-center justify-center rounded-md border border-gold-300/50 bg-forest-700/80 text-gold-300">
        <Building2 className="h-3.5 w-3.5" />
      </div>
      <div className="absolute bottom-2 left-12 flex h-6 w-6 items-center justify-center rounded-full border border-gold-300/50 bg-forest-700/80 text-gold-300">
        <Users className="h-3 w-3" />
      </div>
      <div className="absolute bottom-2 right-12 flex h-6 w-6 items-center justify-center rounded-full border border-gold-300/50 bg-forest-700/80 text-gold-300">
        <Sprout className="h-3 w-3" />
      </div>
      <CircleDot className="absolute right-9 top-1 h-2.5 w-2.5 animate-ping text-gold-300/80" />
    </div>
  );
}
