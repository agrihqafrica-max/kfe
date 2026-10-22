import { useEffect, useState } from 'react';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { DynamicForm } from '@/components/DynamicForm';
import type { FormSlug } from '@/data/forms';
import { FORM_CONFIGS } from '@/data/forms';

const PANEL_EVENT = 'open-registration-panel';

const FORM_OPTIONS: { slug: FormSlug; label: string }[] = [
  { slug: 'farmer-registration', label: 'Farmer' },
  { slug: 'youth-application', label: 'Youth' },
  { slug: 'solution-submission', label: 'Solution' },
  { slug: 'opportunity-listing', label: 'Opportunity' },
  { slug: 'exhibitor-registration', label: 'Exhibitor' },
  { slug: 'partner-enquiry', label: 'Partner' },
  { slug: 'general-contact', label: 'General' },
];

export function openRegistrationPanel(slug: FormSlug = 'farmer-registration') {
  window.dispatchEvent(new CustomEvent<FormSlug>(PANEL_EVENT, { detail: slug }));
}

export function RegistrationPanel() {
  const [slug, setSlug] = useState<FormSlug | null>(null);

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const customEvent = event as CustomEvent<FormSlug>;
      setSlug(customEvent.detail || 'farmer-registration');
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSlug(null);
    };

    window.addEventListener(PANEL_EVENT, handleOpen);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener(PANEL_EVENT, handleOpen);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!slug) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [slug]);

  if (!slug) return null;

  const config = FORM_CONFIGS[slug];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-forest-950/70 backdrop-blur-sm animate-fade-in"
        onClick={() => setSlug(null)}
        aria-label="Close registration panel"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-label="Registration form"
        className="relative flex max-h-[100vh] w-full max-w-4xl flex-col overflow-hidden rounded-none border-forest-200 bg-ivory shadow-2xl animate-scale-in sm:max-h-[90vh] sm:rounded-3xl sm:border"
      >
        {/* Header bar */}
        <div className="flex items-center justify-between gap-4 border-b border-forest-100 bg-gradient-to-r from-forest-700 to-forest-600 px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-300">
              <Sparkles className="h-3 w-3" /> Take part
            </p>
            <h2 className="mt-1 truncate font-display text-lg font-extrabold text-white sm:text-xl">
              {config.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setSlug(null)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close registration panel"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form type selector */}
        <div className="flex gap-1 overflow-x-auto border-b border-forest-100 bg-white px-3 py-2.5 sm:px-5">
          {FORM_OPTIONS.map((option) => {
            const active = option.slug === slug;
            return (
              <button
                key={option.slug}
                type="button"
                onClick={() => setSlug(option.slug)}
                className={`shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? 'bg-forest-600 text-white shadow-sm'
                    : 'text-muted-text hover:bg-forest-50 hover:text-forest-700'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Form body */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-3xl px-5 py-6 sm:px-8 sm:py-7">
            <p className="mb-5 text-sm leading-relaxed text-muted-text">{config.subtitle}</p>
            <DynamicForm key={slug} slug={slug} compact />
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-forest-100 bg-forest-50/60 px-5 py-3 text-center sm:px-8">
          <p className="text-xs text-muted-text">
            Prefer the full page?{' '}
            <button
              type="button"
              onClick={() => {
                setSlug(null);
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.history.pushState({}, '', '/get-involved');
                window.dispatchEvent(new PopStateEvent('popstate'));
              }}
              className="font-semibold text-forest-700 underline decoration-gold-400 underline-offset-2 hover:text-forest-800"
            >
              Open the Get Involved page <ArrowRight className="inline h-3 w-3" />
            </button>
          </p>
        </div>
      </section>
    </div>
  );
}
