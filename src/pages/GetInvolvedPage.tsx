import { useState } from 'react';
import { User, Rocket, FlaskConical, ArrowLeftRight, Store, Handshake, Mail, ChevronRight } from 'lucide-react';
import { PageHero, Section, Reveal, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import type { FormSlug } from '@/data/forms';

interface FormOption {
  slug: FormSlug;
  title: string;
  desc: string;
  icon: typeof User;
}

const FORM_OPTIONS: FormOption[] = [
  { slug: 'farmer-registration', title: 'Farmer Registration', desc: 'Register your farm or livestock enterprise for the Performance Passport and county programmes.', icon: User },
  { slug: 'youth-application', title: 'Youth Programme Application', desc: 'Apply to the Youth Livestock Enterprise Launchpad.', icon: Rocket },
  { slug: 'solution-submission', title: 'Solution Submission', desc: 'Submit a product, technology or method for the Demonstration Lab.', icon: FlaskConical },
  { slug: 'opportunity-listing', title: 'List an Opportunity', desc: 'Post a need or offer on the Deals & Opportunities Exchange.', icon: ArrowLeftRight },
  { slug: 'exhibitor-registration', title: 'Exhibitor Registration', desc: 'Register to exhibit at an upcoming county edition.', icon: Store },
  { slug: 'partner-enquiry', title: 'Partner & Sponsor Enquiry', desc: 'Explore partnering with or sponsoring the programme.', icon: Handshake },
  { slug: 'general-contact', title: 'General Enquiry', desc: 'Have a question? Send us a message.', icon: Mail },
];

export function GetInvolvedPage() {
  const [selected, setSelected] = useState<FormSlug>('farmer-registration');

  return (
    <>
      <PageHero
        eyebrow="Get Involved"
        title="Choose how you want to take part."
        description="Whether you are a farmer, a young entrepreneur, a business, a county partner or simply curious — there is a route for you."
        image="https://images.pexels.com/photos/38296537/pexels-photo-38296537.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <Section className="bg-ivory">
        <div className="grid gap-10 lg:grid-cols-[340px_1fr]">
          {/* Form selector */}
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-muted-text">
                Select a form
              </h2>
              <div className="mt-4 space-y-2">
                {FORM_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = selected === opt.slug;
                  return (
                    <button
                      key={opt.slug}
                      onClick={() => setSelected(opt.slug)}
                      className={`group flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                        active
                          ? 'border-forest-600 bg-white shadow-md'
                          : 'border-forest-100/70 bg-white/60 hover:border-forest-200 hover:bg-white'
                      }`}
                    >
                      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        active ? 'bg-forest-600 text-gold-300' : 'bg-forest-50 text-forest-600'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="flex-1">
                        <span className={`block font-display text-sm font-bold ${active ? 'text-dark-text' : 'text-dark-text/80'}`}>
                          {opt.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-text">{opt.desc}</span>
                      </span>
                      <ChevronRight className={`h-4 w-4 shrink-0 transition-all ${active ? 'text-forest-600' : 'text-muted-text/40 group-hover:text-muted-text'}`} />
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <DynamicForm slug={selected} />
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="Not sure which route fits you?"
        description="Send us a general enquiry and we will help you find the right programme."
        primary={{ label: 'Contact Us', to: '/contact' }}
        secondary={{ label: 'Explore Programmes', to: '/programmes' }}
      />
    </>
  );
}
