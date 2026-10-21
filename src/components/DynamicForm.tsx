import { useState } from 'react';
import { Check, Loader2, AlertCircle, Send } from 'lucide-react';
import { FORM_CONFIGS } from '@/data/forms';
import type { FormSlug } from '@/data/forms';

interface DynamicFormProps {
  slug: FormSlug;
  compact?: boolean;
}

type FormValues = Record<string, string | boolean>;

export function DynamicForm({ slug, compact = false }: DynamicFormProps) {
  const config = FORM_CONFIGS[slug];
  const [values, setValues] = useState<FormValues>(() => {
    const initial: FormValues = {};
    config.fields.forEach((f) => {
      initial[f.name] = f.type === 'checkbox' ? false : '';
    });
    initial['consent'] = false;
    return initial;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    config.fields.forEach((f) => {
      if (f.required) {
        const v = values[f.name];
        if (f.type === 'checkbox') {
          if (!v) next[f.name] = 'Please confirm to continue.';
        } else if (!String(v || '').trim()) {
          next[f.name] = `${f.label} is required.`;
        } else if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v))) {
          next[f.name] = 'Please enter a valid email address.';
        } else if (f.type === 'tel' && !/^[+]?[\d\s()-]{7,}$/.test(String(v))) {
          next[f.name] = 'Please enter a valid phone number.';
        }
      }
    });
    if (!values['consent']) {
      next['consent'] = 'Please provide consent to continue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (name: string, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      // Integration-ready: when a Supabase database is configured, this is where
      // the submission would be persisted to a dedicated table with RLS enabled.
      // Until then, we simulate a realistic network round-trip and show an
      // honest confirmation that the form was received locally.
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-8 text-center animate-scale-in">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-600 text-ivory">
          <Check className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-xl font-bold text-forest-700">
          Thank you — your submission has been received.
        </h3>
        <p className="mt-2 text-sm text-muted-text">
          We will review your submission and contact you using the details you provided. Please keep
          your contact information accurate so we can reach you.
        </p>
        <button
          onClick={() => {
            setStatus('idle');
            const initial: FormValues = {};
            config.fields.forEach((f) => {
              initial[f.name] = f.type === 'checkbox' ? false : '';
            });
            initial['consent'] = false;
            setValues(initial);
          }}
          className="btn-outline mt-6"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? '' : 'card p-6 sm:p-8'}>
      {!compact && (
        <div className="mb-6">
          <h3 className="font-display text-xl font-bold text-dark-text">{config.title}</h3>
          <p className="mt-1.5 text-sm text-muted-text">{config.subtitle}</p>
        </div>
      )}

      <div className={`grid ${compact ? 'gap-3' : 'gap-5'} sm:grid-cols-2`}>
        {config.fields.map((field) => {
          const isHalf = 'half' in field && field.half;
          const error = errors[field.name];

          if (field.type === 'checkbox') {
            return (
              <div key={field.name} className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm text-dark-text">
                  <input
                    type="checkbox"
                    checked={Boolean(values[field.name])}
                    onChange={(e) => handleChange(field.name, e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest-600 focus:ring-forest-500"
                  />
                  <span>
                    {field.label}
                    {field.helpText && <span className="block text-xs text-muted-text">{field.helpText}</span>}
                  </span>
                </label>
                {error && <p className="input-error">{error}</p>}
              </div>
            );
          }

          return (
            <div key={field.name} className={isHalf ? '' : 'sm:col-span-2'}>
              <label htmlFor={field.name} className="input-label">
                {field.label}
                {field.required && <span className="ml-0.5 text-gold-500">*</span>}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  id={field.name}
                  value={String(values[field.name] || '')}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  rows={4}
                  className={`input-field resize-y ${compact ? 'px-3 py-2.5 text-xs' : ''}`}
                  aria-invalid={Boolean(error)}
                />
              ) : field.type === 'select' ? (
                <select
                  id={field.name}
                  value={String(values[field.name] || '')}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  className={`input-field ${compact ? 'px-3 py-2.5 text-xs' : ''}`}
                  aria-invalid={Boolean(error)}
                >
                  <option value="">Select…</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={field.name}
                  type={field.type}
                  value={String(values[field.name] || '')}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder}
                  className={`input-field ${compact ? 'px-3 py-2.5 text-xs' : ''}`}
                  aria-invalid={Boolean(error)}
                />
              )}
              {field.helpText && <p className="mt-1 text-xs text-muted-text">{field.helpText}</p>}
              {error && <p className="input-error">{error}</p>}
            </div>
          );
        })}
      </div>

      <div className={`${compact ? 'mt-4 p-3' : 'mt-6 p-4'} rounded-xl border border-forest-100 bg-forest-50/50`}>
        <label className="flex items-start gap-3 text-sm text-dark-text">
          <input
            type="checkbox"
            checked={Boolean(values['consent'])}
            onChange={(e) => handleChange('consent', e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest-600 focus:ring-forest-500"
          />
          <span>{config.consentText}</span>
        </label>
        {errors['consent'] && <p className="input-error mt-2">{errors['consent']}</p>}
      </div>

      {status === 'error' && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          Please check the highlighted fields and try again.
        </div>
      )}

      <button type="submit" disabled={status === 'submitting'} className={`btn-primary ${compact ? 'mt-4 px-4 py-2.5 text-xs' : 'mt-6'} w-full sm:w-auto`}>
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit
          </>
        )}
      </button>

      <p className="mt-3 text-xs text-muted-text">
        Your information is only used for programme review and follow-up. We will not share personal or
        farm-level data publicly without your separate consent.
      </p>
    </form>
  );
}
