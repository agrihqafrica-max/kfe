import { useEffect, useState } from 'react';
import { ArrowRight, Handshake } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { usePartnerCategories } from '@/lib/useDatabaseData';
import { getIcon } from '@/lib/iconRegistry';
import { supabase } from '@/lib/supabase';

interface PartnerLogo {
  id: string;
  name: string;
  logo_url: string;
  website_url: string | null;
}

type LogoStatus = 'loading' | 'ready' | 'error';

const HTTP_URL = /^https?:\/\//i;

export function PartnerPage() {
  const { partnerCategories } = usePartnerCategories();
  const [logos, setLogos] = useState<PartnerLogo[]>([]);
  const [logoStatus, setLogoStatus] = useState<LogoStatus>('loading');

  useEffect(() => {
    if (!supabase) {
      setLogoStatus('error');
      return;
    }
    let active = true;
    supabase
      .from('partner_logos')
      .select('id, name, logo_url, website_url')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!active) return;
        if (error || !data) {
          setLogoStatus('error');
          return;
        }
        setLogos(data as PartnerLogo[]);
        setLogoStatus('ready');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <section className="relative overflow-hidden bg-forest-700">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(230,185,67,0.18),transparent_32%),linear-gradient(135deg,#031f16_0%,#073a2b_58%,#0b2340_100%)]" />
        <div className="container-content relative py-16 lg:py-24">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                Partner With Us
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl text-balance">
                Partner with Kenya's livestock-sector platform.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/80 text-pretty">
                We welcome partnerships with county governments, research institutions, veterinary providers,
                feed businesses, technology companies, processors, finance providers and development
                organisations.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button onClick={() => navigate('/get-involved')} className="btn-gold">
                  Submit a partner enquiry
                  <ArrowRight className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2 text-sm text-ivory/70">
                  <Handshake className="h-4 w-4 text-gold-300" />
                  Technical, commercial and development partnerships
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest-900 py-8 sm:py-10">
        <div className="container-content">
          <Reveal>
            <div className="flex items-center justify-center gap-4 text-center">
              <span className="hidden h-px flex-1 bg-gold-300/50 sm:block" />
              <h2 className="font-display text-xl font-extrabold uppercase tracking-[0.12em] text-white sm:text-2xl">
Examples of Potential Connections
              </h2>
              <span className="hidden h-px flex-1 bg-gold-300/50 sm:block" />
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl bg-white/95">
              {logoStatus === 'loading' && (
                <div className="grid grid-cols-3 gap-px bg-forest-100 sm:grid-cols-4 lg:grid-cols-6">
                  {Array.from({ length: 6 }, (_, i) => (
                    <div key={i} className="h-20 animate-pulse bg-white" />
                  ))}
                </div>
              )}
              {logoStatus === 'error' && (
                <p className="px-6 py-10 text-center text-sm text-dark-text/70">We could not load our partners right now. Please refresh the page.</p>
              )}
              {logoStatus === 'ready' && logos.length === 0 && (
                <p className="px-6 py-10 text-center text-sm text-dark-text/70">Partner logos will appear here soon.</p>
              )}
              {logoStatus === 'ready' && logos.length > 0 && (
                <div className="grid grid-cols-3 gap-px bg-forest-100 sm:grid-cols-4 lg:grid-cols-6">
                  {logos.map((partner) => {
                    const logo = (
                      <>
                        <img src={partner.logo_url} alt={`${partner.name} logo`} className="h-9 max-w-full object-contain" loading="lazy" />
                        <span className="w-full truncate text-center text-xs font-semibold leading-tight text-dark-text/80">{partner.name}</span>
                      </>
                    );
                    const tileClass = 'flex h-24 flex-col items-center justify-center gap-1.5 bg-white px-2 py-2';
                    return partner.website_url && HTTP_URL.test(partner.website_url) ? (
                      <a
                        key={partner.id}
                        href={partner.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${tileClass} transition-colors hover:bg-forest-50`}
                      >
                        {logo}
                      </a>
                    ) : (
                      <div key={partner.id} className={tileClass}>
                        {logo}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            <p className="mt-4 text-center text-sm leading-relaxed text-ivory/75 text-pretty">
              These are examples of potential connections. They are not presented as confirmed participating organisations, signed partnerships or guaranteed services. Actual connections depend on the specific edition, exhibitors present and farmer needs identified.
            </p>
          </Reveal>
        </div>
      </section>

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Partner Categories"
          title="Ten ways to partner."
          description="Each partner category plays a defined role. Find the one that fits your organisation."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {partnerCategories.map((partner, i) => {
            const Icon = getIcon(partner.iconKey);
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
