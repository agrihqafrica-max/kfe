import { useState } from 'react';
import { User, Rocket, FlaskConical, ArrowLeftRight, Store, Handshake, Mail, ChevronRight } from 'lucide-react';
import { navigate } from '@/components/Router';
import { DynamicForm } from '@/components/DynamicForm';
import type { FormSlug } from '@/data/forms';
import { FORM_CONFIGS } from '@/data/forms';

interface FormOption {
  slug: FormSlug;
  title: string;
  desc: string;
  icon: typeof User;
}

const FORM_OPTIONS: FormOption[] = [
  { slug: 'farmer-registration', title: 'Farmer Registration', desc: 'Register your farm or livestock enterprise.', icon: User },
  { slug: 'youth-application', title: 'Youth Programme Application', desc: 'Apply to the Youth Enterprise Launchpad.', icon: Rocket },
  { slug: 'solution-submission', title: 'Solution Submission', desc: 'Submit a product, technology or method.', icon: FlaskConical },
  { slug: 'opportunity-listing', title: 'List an Opportunity', desc: 'Post a need or offer in the exchange.', icon: ArrowLeftRight },
  { slug: 'exhibitor-registration', title: 'Exhibitor Registration', desc: 'Register for an upcoming county edition.', icon: Store },
  { slug: 'partner-enquiry', title: 'Partner & Sponsor Enquiry', desc: 'Explore partnering with the programme.', icon: Handshake },
  { slug: 'general-contact', title: 'General Enquiry', desc: 'Send us a question or message.', icon: Mail },
];

export function GetInvolvedPage() {
  const [selected, setSelected] = useState<FormSlug>('farmer-registration');
  const selectedOption = FORM_OPTIONS.find((option) => option.slug === selected);

  return (
    <section className="min-h-[calc(100vh-112px)] bg-forest-800 py-6 sm:py-8 lg:py-10">
      <div className="container-content">
        <div className="grid gap-4 lg:h-[calc(100vh-192px)] lg:min-h-[650px] lg:grid-cols-[0.78fr_1.05fr_1.35fr]">
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-forest-700 p-6 text-ivory shadow-xl sm:p-8">
            <div>
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                Get Involved
              </p>
              <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl text-balance">
                Be part of livestock progress.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
                Whether you are a farmer, young entrepreneur, business, county partner or simply curious,
                choose a route and start the conversation here.
              </p>
            </div>
            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">One place to start</p>
              <p className="mt-2 text-sm leading-relaxed text-ivory/65">
                Pick the form that matches your goal. Your details stay private and are used for programme review and follow-up.
              </p>
              <button onClick={() => navigate('/programmes')} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold-300 hover:text-gold-200">
                Understand the programmes <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="min-h-0 rounded-2xl border border-forest-100/70 bg-ivory p-4 shadow-xl sm:p-5">
            <div className="flex items-end justify-between gap-3 border-b border-forest-100 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest-600">Choose a route</p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-dark-text">Select a form</h2>
              </div>
              <span className="text-xs font-semibold text-muted-text">{FORM_OPTIONS.length} options</span>
            </div>
            <div className="mt-3 space-y-1.5 lg:max-h-[calc(100%-58px)] lg:overflow-y-auto lg:pr-1">
              {FORM_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = selected === option.slug;
                return (
                  <button
                    key={option.slug}
                    onClick={() => setSelected(option.slug)}
                    className={`group flex w-full items-center gap-2.5 rounded-xl border p-3 text-left transition-all ${
                      active ? 'border-forest-600 bg-white shadow-sm' : 'border-transparent hover:border-forest-100 hover:bg-white'
                    }`}
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${active ? 'bg-forest-600 text-gold-300' : 'bg-forest-50 text-forest-600'}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate font-display text-[13px] font-bold ${active ? 'text-dark-text' : 'text-dark-text/80'}`}>{option.title}</span>
                      <span className="mt-0.5 block truncate text-[11px] text-muted-text">{option.desc}</span>
                    </span>
                    <ChevronRight className={`h-4 w-4 shrink-0 ${active ? 'text-forest-600' : 'text-muted-text/30'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="min-h-0 rounded-2xl border border-forest-100/70 bg-white p-4 shadow-xl sm:p-5 lg:overflow-y-auto">
            <div className="mb-4 border-b border-gray-100 pb-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-600">Your details</p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-dark-text">{selectedOption?.title}</h2>
              <p className="mt-1 text-xs text-muted-text">{FORM_CONFIGS[selected].subtitle}</p>
            </div>
            <DynamicForm slug={selected} compact />
          </div>
        </div>
      </div>
    </section>
  );
}
