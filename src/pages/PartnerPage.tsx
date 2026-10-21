import { ArrowRight } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { PARTNER_CATEGORIES } from '@/data/partners';

export function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner With Us"
        title="Partner with Kenya's livestock-sector platform."
        description="We work with county governments, research institutions, veterinary providers, feed businesses, technology companies, processors, finance providers and development organisations."
        image="https://images.pexels.com/photos/955388/pexels-photo-955388.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      >
        <button onClick={() => navigate('/get-involved')} className="btn-gold">
          Submit a partner enquiry
          <ArrowRight className="h-4 w-4" />
        </button>
      </PageHero>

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
