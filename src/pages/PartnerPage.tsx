import { ArrowRight, Building2, Handshake, ShieldCheck } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { PARTNER_CATEGORIES } from '@/data/partners';

const PARTNER_SHOWCASE = [
  { name: 'Co-operative Bank', mark: 'CO-OP', tone: 'bg-red-50 text-red-700' },
  { name: 'Shell', mark: 'SHELL', tone: 'bg-red-50 text-red-700' },
  { name: 'Kenya Dairy Board', mark: 'KDB', tone: 'bg-sky-50 text-sky-700' },
  { name: 'KALRO', mark: 'KALRO', tone: 'bg-amber-50 text-amber-700' },
  { name: 'County Governments', mark: 'COUNTIES', tone: 'bg-forest-50 text-forest-700' },
  { name: 'AGRA', mark: 'AGRA', tone: 'bg-lime-50 text-lime-700' },
  { name: 'FAO', mark: 'FAO', tone: 'bg-blue-50 text-blue-700' },
  { name: 'Safaricom', mark: 'SAFARICOM', tone: 'bg-red-50 text-red-700' },
  { name: 'KCB', mark: 'KCB', tone: 'bg-green-50 text-green-700' },
  { name: 'Development & research partners', mark: 'PARTNERS', tone: 'bg-slate-50 text-slate-700' },
];

export function PartnerPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-700">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(230,185,67,0.18),transparent_32%),linear-gradient(135deg,#031f16_0%,#073a2b_58%,#0b2340_100%)]" />
        <div className="container-content relative py-14 lg:py-20">
          <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.35fr]">
            <Reveal>
              <div className="flex h-full flex-col justify-center rounded-3xl border border-gold-300/25 bg-forest-900/55 p-7 shadow-2xl backdrop-blur-sm sm:p-10">
                <p className="eyebrow-gold">
                  <span className="h-px w-6 bg-current opacity-40" />
                  Partner With Us
                </p>
                <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl text-balance">
                  Partner with Kenya's livestock-sector platform.
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-ivory/80 text-pretty">
                  We work with county governments, research institutions, veterinary providers, feed
                  businesses, technology companies, processors, finance providers and development
                  organisations.
                </p>
                <button onClick={() => navigate('/get-involved')} className="btn-gold mt-8 self-start">
                  Submit a partner enquiry
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-5">
                  <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                  <p className="text-sm text-ivory/65">
                    Connect your organisation to farmers, enterprises, expertise, technology and
                    markets — with follow-up after the exhibition.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="rounded-3xl border border-white/15 bg-ivory p-5 shadow-2xl sm:p-7">
                <div className="flex flex-col justify-between gap-3 border-b border-forest-100 pb-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="eyebrow">
                      <span className="h-px w-6 bg-current opacity-40" />
                      Partner ecosystem
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-extrabold text-dark-text sm:text-3xl">
                      Organisations that can help move livestock progress forward.
                    </h2>
                  </div>
                  <Building2 className="hidden h-10 w-10 shrink-0 text-forest-200 sm:block" />
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {PARTNER_SHOWCASE.map((partner) => (
                    <div
                      key={partner.name}
                      className="group flex min-h-24 flex-col items-center justify-center rounded-2xl border border-forest-100/70 bg-white p-3 text-center transition-all hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-md"
                    >
                      <span className={`flex h-10 min-w-16 items-center justify-center rounded-lg px-2 font-display text-xs font-extrabold tracking-tight ${partner.tone}`}>
                        {partner.mark}
                      </span>
                      <span className="mt-2 text-[11px] font-semibold leading-tight text-dark-text/75">
                        {partner.name}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold-200 bg-gold-50/70 p-3.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <p className="text-xs leading-relaxed text-dark-text/75">
                    Illustrative partner prospects and ecosystem categories only. These organisations
                    are not presented as confirmed sponsors, exhibitors or signed partners.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Partner Categories"
          title="Ten ways to partner."
          description="Each partner category plays a defined role. Find the one that fits your organisation."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNER_CATEGORIES.map((partner, i) => {
            const Icon = partner.icon;
            return (
              <Reveal key={partner.name} delay={i * 50}>
                <div className="card h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-[15px] font-bold text-dark-text">{partner.name}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-text text-pretty">{partner.role}</p>
                  <div className="mt-4 rounded-lg bg-forest-50/60 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">Participation pathway</p>
                    <p className="mt-1 text-xs text-muted-text text-pretty">{partner.pathway}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                Partner Enquiry
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                Tell us how you would like to partner.
              </h2>
              <p className="mt-4 text-muted-text text-pretty">
                Share your organisation details and the kind of partnership you are interested in. We
                will review and get in touch. Partnership arrangements are confirmed only through a
                separate written agreement.
              </p>

              <div className="mt-6 space-y-3 rounded-xl border border-forest-100 bg-forest-50/50 p-5">
                <h3 className="font-display text-sm font-bold text-dark-text">Display of partner logos</h3>
                <p className="text-sm text-muted-text text-pretty">
                  We display official organisation logos only when their actual image files and
                  approval are available. We do not invent partnerships or use fabricated logos.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <DynamicForm slug="partner-enquiry" />
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="Ready to build a stronger livestock economy together?"
        description="Partner with the programme and help connect knowledge, technology and markets to measurable results."
        primary={{ label: 'Get Involved', to: '/get-involved' }}
        secondary={{ label: 'Contact Us', to: '/contact' }}
        variant="navy"
      />
    </>
  );
}
