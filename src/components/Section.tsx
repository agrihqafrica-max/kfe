import type { ReactNode } from 'react';
import { navigate } from '@/components/Router';
import { useScrollReveal } from '@/lib/useScrollReveal';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerClassName?: string;
}

export function Section({ children, className = '', id, containerClassName = '' }: SectionProps) {
  return (
    <section id={id} className={`py-16 lg:py-24 ${className}`}>
      <div className={`container-content ${containerClassName}`}>{children}</div>
    </section>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowGold?: boolean;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowGold = false,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <p className={eyebrowGold ? 'eyebrow-gold' : 'eyebrow'}>
          <span className="h-px w-6 bg-current opacity-40" />
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base text-muted-text sm:text-lg text-pretty">{description}</p>
      )}
    </div>
  );
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, image, align = 'left', children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-700">
      <div className="absolute inset-0">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover opacity-35"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/90 via-forest-800/70 to-forest-700/40" />
      </div>
      <div className="container-content relative py-20 lg:py-28">
        <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
          {eyebrow && (
            <p className="eyebrow-gold">
              <span className="h-px w-6 bg-current opacity-40" />
              {eyebrow}
            </p>
          )}
          <h1 className="mt-4 font-display text-4xl font-extrabold text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08] text-balance">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg text-ivory/80 text-pretty">{description}</p>
          )}
          {children && <div className={`mt-8 ${align === 'center' ? 'flex justify-center' : ''}`}>{children}</div>}
        </div>
      </div>
    </section>
  );
}

interface CTASectionProps {
  title: string;
  description?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
  variant?: 'forest' | 'navy';
}

export function CTASection({ title, description, primary, secondary, variant = 'forest' }: CTASectionProps) {
  const bg = variant === 'navy' ? 'bg-navy-500' : 'bg-forest-700';
  return (
    <Section className={`${bg} text-ivory`}>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">{title}</h2>
        {description && <p className="mt-4 text-lg text-ivory/80 text-pretty">{description}</p>}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {primary && (
            <button onClick={() => navigate(primary.to)} className="btn-gold">
              {primary.label}
            </button>
          )}
          {secondary && (
            <button onClick={() => navigate(secondary.to)} className="btn-outline-light">
              {secondary.label}
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}
