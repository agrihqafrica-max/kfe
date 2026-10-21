import { ArrowRight, Handshake } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { PARTNER_CATEGORIES } from '@/data/partners';

const PARTNER_SHOWCASE = [
  { name: 'Kenya Dairy Board', logo: 'https://agrarian.co.ke/wp-content/uploads/2025/02/Kenya-Dairy-Board-KDB.png' },
  { name: 'KALRO', logo: 'https://www.star-idaz.net/wp-content/uploads/2024/07/kalro-logo.webp' },
  { name: 'Equity Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Equity_Group_Logo.png' },
  { name: 'Safaricom', logo: 'https://www.safaricom.co.ke/images/SAF-MAIN-LOGO.png' },
  { name: 'KCB Bank', logo: 'https://upload.wikimedia.org/wikipedia/en/d/de/KCB_Bank_Kenya_Limited_logo.png' },
  { name: 'Bayer', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Logo_Bayer.svg' },
  { name: 'AGRA', logo: 'https://agra.org/wp-content/themes/agra/assets/img/footer-logo.png' },
  { name: 'Shell', logo: 'https://logos-world.net/wp-content/uploads/2020/11/Shell-Logo.png' },
];

export function PartnerPage() {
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
                We work with county governments, research institutions, veterinary providers, feed
                businesses, technology companies, processors, finance providers and development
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
                Partners &amp; Sponsors
              </h2>
              <span className="hidden h-px flex-1 bg-gold-300/50 sm:block" />
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-forest-200/40 bg-white/95 px-3 py-5 sm:px-5">
              <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-4 lg:grid-cols-8 lg:gap-x-0">
                {PARTNER_SHOWCASE.map((partner, index) => (
                  <div
                    key={partner.name}
                    className={`flex min-h-24 flex-col items-center justify-center gap-2.5 px-2 text-center ${
                      index !== PARTNER_SHOWCASE.length - 1 ? 'lg:border-r lg:border-forest-100' : ''
                    } ${index % 2 === 0 ? 'border-r border-forest-100 lg:border-r' : 'border-r-0 lg:border-r'}`}
                  >
                    <img src={partner.logo} alt={`${partner.name} logo`} className="h-10 w-24 object-contain sm:h-11" loading="lazy" />
                    <span className="text-[11px] font-semibold leading-tight text-dark-text/70 sm:text-xs">{partner.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-4 text-center text-xs text-ivory/55">
              Illustrative partner prospects and ecosystem categories only. Confirmed sponsors and exhibitors will be identified separately.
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
