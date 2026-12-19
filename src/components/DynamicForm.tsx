import { useState } from 'react';
import { AlertCircle, Check, Loader2, Send } from 'lucide-react';
import { FORM_CONFIGS } from '@/data/forms';
import type { FormField, FormSlug } from '@/data/forms';
import { supabase } from '@/lib/supabase';

interface DynamicFormProps {
  slug: FormSlug;
  compact?: boolean;
}

type FormValues = Record<string, string | boolean>;
type FormStatus = 'idle' | 'submitting' | 'success' | 'validation-error' | 'submission-error';

function createInitialValues(fields: FormField[]): FormValues {
  const initial: FormValues = { consent: false };
  fields.forEach((field) => {
    initial[field.name] = field.type === 'checkbox' ? false : '';
  });
  return initial;
}

function fieldLimit(field: FormField): number | undefined {
  if (field.type === 'checkbox' || field.type === 'select' || field.type === 'date' || field.type === 'number') return 'maxLength' in field ? field.maxLength : undefined;
  return field.maxLength ?? (field.type === 'textarea' ? 1200 : field.type === 'tel' ? 30 : 160);
}

function validateField(field: FormField, value: string | boolean): string | null {
  if (field.type === 'checkbox') return field.required && !value ? 'Please confirm to continue.' : null;

  const text = String(value ?? '').trim();
  if (field.required && !text) return `${field.label} is required.`;
  if (!text) return null;

  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
    return 'Please enter a valid email address.';
  }

  if (field.type === 'tel') {
    const digits = text.replace(/\D/g, '');
    if (!/^[+]?[\d\s().-]+$/.test(text) || digits.length < 7 || digits.length > 15) {
      return 'Please enter a valid phone number.';
    }
  }

  if (field.type === 'number') {
    const number = Number(text);
    if (!Number.isInteger(number)) return `${field.label} must be a whole number.`;
    if (field.min !== undefined && number < field.min) return `${field.label} must be at least ${field.min}.`;
    if (field.max !== undefined && number > field.max) return `${field.label} must be no more than ${field.max}.`;
  }

  if (field.type === 'select' && field.options && !field.options.includes(text)) {
    return 'Please choose one of the available options.';
  }

  const limit = fieldLimit(field);
  if (limit && text.length > limit) return `${field.label} must be ${limit} characters or fewer.`;
  return null;
}

export function DynamicForm({ slug, compact = false }: DynamicFormProps) {
  const config = FORM_CONFIGS[slug];
  const [values, setValues] = useState<FormValues>(() => createInitialValues(config.fields));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    config.fields.forEach((field) => {
      const error = validateField(field, values[field.name]);
      if (error) next[field.name] = error;
    });
    if (!values.consent) next.consent = 'Please provide consent to continue.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (name: string, value: string | boolean) => {
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    }
    if (status === 'validation-error' || status === 'submission-error') setStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) {
      setStatus('validation-error');
      return;
    }

    setStatus('submitting');
    const submissionData = Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value]),
    );

    try {
      if (supabase) {
        const { error } = await supabase.from('form_submissions').insert({ form_slug: slug, data: submissionData });
        if (error) throw error;
      } else {
        throw new Error('The submission service is not configured. Please try again later.');
      }
      setStatus('success');
    } catch (error) {
      console.error('form submission failed', error);
      setStatus('submission-error');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-8 text-center animate-scale-in">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-600 text-ivory"><Check className="h-7 w-7" /></div>
        <h3 className="mt-5 font-display text-xl font-bold text-forest-700">Thank you — your submission has been received.</h3>
        <p className="mt-2 text-sm text-muted-text">We will review your submission and contact you using the details you provided. Please keep your contact information accurate so we can reach you.</p>
        <button onClick={() => { setStatus('idle'); setErrors({}); setValues(createInitialValues(config.fields)); }} className="btn-outline mt-6">Submit another response</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={`${compact ? '' : 'card p-6 sm:p-8'} relative`}>
      {!compact && (
        <div className="mb-6 border-b border-forest-100 pb-5">
          <p className="eyebrow"><span className="h-px w-6 bg-current opacity-40" /> Secure enquiry</p>
          <h3 className="mt-2 font-display text-xl font-bold text-dark-text">{config.title}</h3>
          <p className="mt-1.5 text-sm text-muted-text">{config.subtitle}</p>
        </div>
      )}

      <div className={`grid ${compact ? 'gap-3' : 'gap-5'} sm:grid-cols-2`}>
        {config.fields.map((field) => {
          const isHalf = 'half' in field && field.half;
          const error = errors[field.name];
          const describedBy = error ? `${field.name}-error` : field.helpText ? `${field.name}-help` : undefined;

          if (field.type === 'checkbox') {
            return (
              <div key={field.name} className="sm:col-span-2">
                <label className="flex items-start gap-3 text-sm text-dark-text">
                  <input type="checkbox" checked={Boolean(values[field.name])} onChange={(event) => handleChange(field.name, event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest-600 focus:ring-forest-500" aria-invalid={Boolean(error)} aria-describedby={describedBy} />
                  <span>{field.label}{field.helpText && <span id={`${field.name}-help`} className="block text-xs text-muted-text">{field.helpText}</span>}</span>
                </label>
                {error && <p id={`${field.name}-error`} className="input-error">{error}</p>}
              </div>
            );
          }

          const limit = fieldLimit(field);
          return (
            <div key={field.name} className={isHalf ? '' : 'sm:col-span-2'}>
              <label htmlFor={field.name} className="input-label">{field.label}{field.required && <span className="ml-0.5 text-gold-500">*</span>}</label>
              {field.type === 'textarea' ? (
                <textarea id={field.name} value={String(values[field.name] || '')} onChange={(event) => handleChange(field.name, event.target.value)} placeholder={field.placeholder} rows={compact ? 4 : 5} maxLength={limit} className={`input-field resize-y ${compact ? 'px-3 py-2.5 text-xs' : ''} ${error ? 'border-red-400 ring-1 ring-red-100' : ''}`} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
              ) : field.type === 'select' ? (
                <select id={field.name} value={String(values[field.name] || '')} onChange={(event) => handleChange(field.name, event.target.value)} className={`input-field ${compact ? 'px-3 py-2.5 text-xs' : ''} ${error ? 'border-red-400 ring-1 ring-red-100' : ''}`} aria-invalid={Boolean(error)} aria-describedby={describedBy}>
                  <option value="">Select…</option>
                  {field.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              ) : (
                <input id={field.name} type={field.type} value={String(values[field.name] || '')} onChange={(event) => handleChange(field.name, event.target.value)} placeholder={field.placeholder} maxLength={limit} min={field.min} max={field.max} className={`input-field ${compact ? 'px-3 py-2.5 text-xs' : ''} ${error ? 'border-red-400 ring-1 ring-red-100' : ''}`} aria-invalid={Boolean(error)} aria-describedby={describedBy} />
              )}
              {field.helpText && <p id={`${field.name}-help`} className="mt-1 text-xs text-muted-text">{field.helpText}</p>}
              {error && <p id={`${field.name}-error`} className="input-error">{error}</p>}
            </div>
          );
        })}
      </div>

      <div className={`${compact ? 'mt-4 p-3' : 'mt-6 p-4'} rounded-xl border border-forest-100 bg-forest-50/50`}>
        <label className="flex items-start gap-3 text-sm text-dark-text"><input type="checkbox" checked={Boolean(values.consent)} onChange={(event) => handleChange('consent', event.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-300 text-forest-600 focus:ring-forest-500" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} /><span>{config.consentText}</span></label>
        {errors.consent && <p id="consent-error" className="input-error mt-2">{errors.consent}</p>}
      </div>

      {status === 'validation-error' && <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />Please review the highlighted fields before submitting.</div>}
      {status === 'submission-error' && <div className="mt-4 flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />We could not send your submission right now. Please try again.</div>}

      <button type="submit" disabled={status === 'submitting'} className={`btn-primary ${compact ? 'mt-4 px-4 py-2.5 text-xs' : 'mt-6'} w-full sm:w-auto`}>
        {status === 'submitting' ? <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</> : <><Send className="h-4 w-4" /> Submit</>}
      </button>
      <p className="mt-3 text-xs text-muted-text">Your information is only used for programme review and follow-up. We will not share personal or farm-level data publicly without your separate consent.</p>
    </form>
  );
}
