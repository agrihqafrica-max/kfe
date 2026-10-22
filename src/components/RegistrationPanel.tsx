import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DynamicForm } from '@/components/DynamicForm';
import type { FormSlug } from '@/data/forms';

const PANEL_EVENT = 'open-registration-panel';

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

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-forest-900/60 backdrop-blur-sm"
        onClick={() => setSlug(null)}
        aria-label="Close registration panel"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Registration form"
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl border-t border-forest-200 bg-ivory shadow-2xl animate-slide-in"
      >
        <div className="mx-auto max-w-5xl px-5 pb-8 pt-5 sm:px-8 sm:pt-6">
          <div className="mb-5 flex items-start justify-between gap-5 border-b border-forest-100 pb-4">
            <div>
              <p className="eyebrow">Take part</p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-dark-text sm:text-3xl">Start your registration</h2>
              <p className="mt-1 text-sm text-muted-text">Complete the form without leaving this page.</p>
            </div>
            <button
              type="button"
              onClick={() => setSlug(null)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest-100 text-forest-700 transition-colors hover:bg-forest-50"
              aria-label="Close registration panel"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <DynamicForm key={slug} slug={slug} />
        </div>
      </section>
    </div>
  );
}
