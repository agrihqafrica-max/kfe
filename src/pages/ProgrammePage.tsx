import { ArrowRight, ArrowLeft, Check, AlertCircle, Link2 } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { useProgramme, useLivestockSystems, useYouthOpportunities, useOpportunities, useOpportunityCategories } from '@/lib/useDatabaseData';
import { getIcon } from '@/lib/iconRegistry';

interface ProgrammePageProps {
  slug: string;
}

export function ProgrammePage({ slug }: ProgrammePageProps) {
  const { programme, loading } = useProgramme(slug);

  if (loading) {
    return (
      <Section className="bg-ivory">
        <div className="mx-auto max-w-md text-center">
          <p className="text-muted-text">Loading…</p>
        </div>
      </Section>
    );
  }

  if (!programme) {
    return (
      <Section className="bg-ivory">
        <div className="mx-auto max-w-md text-center">
          <h1 className="font-display text-2xl font-bold text-dark-text">Programme not found</h1>
          <p className="mt-3 text-muted-text">The programme you are looking for does not exist.</p>
          <button onClick={() => navigate('/programmes')} className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" /> Back to all programmes
          </button>
        </div>
      </Section>
    );
  }

  const { livestockSystems: livestockSystemsFromDb } = useLivestockSystems();
  const formSlug = mapProgrammeToForm(programme.slug);

  return (
    <>
      <PageHero
        eyebrow={`Programme ${programme.number}`}
        title={programme.headline}
        description={programme.tagline}
        image={programme.image}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate('/get-involved')} className="btn-gold">
            {programme.ctaPrimary.label}
            <ArrowRight className="h-4 w-4" />
          </button>
          {programme.ctaSecondary && (
            <button onClick={() => navigate(programme.ctaSecondary!.to)} className="btn-outline-light">
              {programme.ctaSecondary.label}
            </button>
          )}
        </div>
      </PageHero>

      {/* Problem & Service */}
      <Section className="bg-ivory">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                The Problem
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                Exhibitions alone don{"\u2019"}t change livestock outcomes.
              </h2>
              <p className="mt-4 text-muted-text text-pretty">
                Farmers attend exhibitions, see products and hear promises — but too often there is
                no structured follow-up, no measurement of what actually changed, and no honest
                comparison of what works under real conditions.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                What We Offer
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                {programme.shortName}
              </h2>
              <p className="mt-4 text-muted-text text-pretty">{programme.description}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* How it works — steps */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="How It Works"
          title={`The ${programme.shortName} journey.`}
          description="A clear, structured process — not a one-off event."
        />

        <div className="mt-12">
          <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programme.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <div className="card h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-600 font-display text-sm font-bold text-gold-300">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-base font-bold text-dark-text">{step.title}</h3>
                  </div>
                  <p className="mt-3 text-sm text-muted-text text-pretty">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Programme-specific content */}
      <ProgrammeSpecificContent slug={programme.slug} />

      {/* Relevant livestock systems */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="Relevant Livestock Systems"
          title="Which livestock systems does this involve?"
          description="Each system has species-specific needs. This programme adjusts its approach accordingly."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {livestockSystemsFromDb.map((system) => {
            const SysIcon = getIcon(system.iconKey);
            return (
              <Reveal key={system.slug}>
                <button
                  onClick={() => navigate(`/livestock-systems/${system.slug}`)}
                  className="group flex w-full items-center gap-3 rounded-xl border border-forest-100/70 bg-ivory p-4 text-left transition-all hover:border-forest-200 hover:shadow-md"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
                    <SysIcon className="h-5 w-5" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-sm font-bold text-dark-text">{system.shortName}</span>
                    <span className="block text-xs text-muted-text">{system.tagline}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-forest-600 opacity-0 transition-opacity group-hover:opacity-100" />
                </button>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Outputs & outcomes */}
      <Section className="bg-forest-50/60">
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                Expected Outputs
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text text-balance">
                What the programme produces.
              </h2>
              <ul className="mt-6 space-y-3">
                {programme.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-dark-text/85">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                Outcomes We Measure
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text text-balance">
                What we follow up on.
              </h2>
              <div className="mt-6 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                  <p className="text-sm text-dark-text/80">
                    Outcomes are tracked through the 180-Day County Results Ledger. We distinguish
                    self-reported information from verified results, and clearly label preliminary
                    findings. We do not publish invented statistics.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Linked programmes */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="Connected Programmes"
          title="No programme operates in isolation."
          description="This programme connects to others to form the full system."
        />

        <div className="mt-8 flex flex-wrap gap-4">
          {programme.linkedProgrammes.map((link) => (
            <button
              key={link.to}
              onClick={() => navigate(link.to)}
              className="group flex items-center gap-3 rounded-xl border border-forest-100/70 bg-ivory px-5 py-4 transition-all hover:border-forest-200 hover:shadow-md"
            >
              <Link2 className="h-5 w-5 text-forest-600" />
              <span className="font-display text-sm font-bold text-dark-text">{link.label}</span>
              <ArrowRight className="h-4 w-4 text-forest-600 transition-transform group-hover:translate-x-1" />
            </button>
          ))}
        </div>
      </Section>

      {/* Registration / enquiry form */}
      <Section className="bg-ivory">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                Take Part
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                Register your interest in {programme.shortName}.
              </h2>
              <p className="mt-4 text-muted-text text-pretty">
                Complete the form and our team will review your submission and contact you using the
                details you provide. We will only use your information for programme review and
                follow-up.
              </p>

              {programme.ctaSecondary && (
                <div className="mt-6 space-y-2.5">
                  <p className="text-sm font-semibold text-dark-text">Other ways to engage:</p>
                  {programme.ctaSecondary && (
                    <button onClick={() => navigate(programme.ctaSecondary!.to)} className="block text-sm font-medium text-forest-700 hover:text-forest-800">
                      → {programme.ctaSecondary.label}
                    </button>
                  )}
                  {programme.ctaTertiary && (
                    <button onClick={() => navigate(programme.ctaTertiary!.to)} className="block text-sm font-medium text-forest-700 hover:text-forest-800">
                      → {programme.ctaTertiary.label}
                    </button>
                  )}
                </div>
              )}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <DynamicForm slug={formSlug} />
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="See the full system."
        description="Explore all five programmes and how they connect."
        primary={{ label: 'All Programmes', to: '/programmes' }}
        secondary={{ label: 'Livestock Systems', to: '/livestock-systems' }}
      />
    </>
  );
}

function mapProgrammeToForm(slug: string): 'farmer-registration' | 'youth-application' | 'solution-submission' | 'opportunity-listing' | 'general-contact' {
  switch (slug) {
    case 'performance-passport':
      return 'farmer-registration';
    case 'youth-launchpad':
      return 'youth-application';
    case 'demonstration-lab':
      return 'solution-submission';
    case 'opportunities-exchange':
      return 'opportunity-listing';
    default:
      return 'general-contact';
  }
}

function ProgrammeSpecificContent({ slug }: { slug: string }) {
  if (slug === 'performance-passport') return <PassportContent />;
  if (slug === 'youth-launchpad') return <YouthContent />;
  if (slug === 'demonstration-lab') return <DemoContent />;
  if (slug === 'opportunities-exchange') return <ExchangeContent />;
  if (slug === 'results-ledger') return <LedgerContent />;
  return null;
}

function PassportContent() {
  const species = [
    { name: 'Dairy cattle', metrics: ['Milk yield per cow per day', 'Lactation records', 'Breeding & AI history', 'Mastitis & vaccination records', 'Feed cost per litre'] },
    { name: 'Beef cattle', metrics: ['Birth & weaning weights', 'Weight gain & finishing period', 'Breeding records', 'Vaccination & deworming', 'Cost per kg of gain'] },
    { name: 'Dairy goats', metrics: ['Milk yield per doe', 'Kidding records', 'Kid survival', 'Breeding stock lineage', 'Health & parasite control'] },
    { name: 'Poultry', metrics: ['Egg production / bird survival', 'Flock cycles', 'Feed conversion', 'Vaccination schedule', 'Mortality records'] },
    { name: 'Pigs', metrics: ['Litter size & weaning', 'Growth rate', 'Feed conversion', 'Reproductive health', 'Biosecurity records'] },
  ];

  return (
    <Section className="bg-forest-50/60">
      <SectionHeading
        eyebrow="Species-Specific Records"
        title="Each livestock type is measured differently."
        description="The Performance Passport adapts to the species. These are examples of the information recorded — not an identical checklist for every farm."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {species.map((sp, i) => (
          <Reveal key={sp.name} delay={i * 60}>
            <div className="card h-full p-6">
              <h3 className="font-display text-base font-bold text-dark-text">{sp.name}</h3>
              <ul className="mt-3 space-y-2">
                {sp.metrics.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-sm text-muted-text">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
            <p className="text-sm text-dark-text/80">
              <span className="font-semibold">Important:</span> The Performance Passport is a
              proposed programme record — not an official certificate of genetic quality. It uses
              qualified technical partners and recognised systems where required. Private farm data
              is protected and collected with appropriate consent.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function YouthContent() {
  const { youthOpportunities: youthOpps } = useYouthOpportunities();
  return (
    <Section className="bg-forest-50/60">
      <SectionHeading
        eyebrow="Enterprise Opportunities"
        title="Real business areas young people can build."
        description="The Youth Launchpad supports enterprises across the livestock value chain — from fodder to processing."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {youthOpps.map((opp, i) => (
          <Reveal key={opp.title} delay={i * 50}>
            <div className="card h-full p-5">
              <h3 className="font-display text-[15px] font-bold text-dark-text">{opp.title}</h3>
              <p className="mt-2 text-sm text-muted-text text-pretty">{opp.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
            <p className="text-sm text-dark-text/80">
              <span className="font-semibold">Honest expectations:</span> The programme does not
              promise financing, guaranteed business success or jobs. Applications and referral
              opportunities reflect actual programme arrangements.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function DemoContent() {
  const questions = [
    'What does a feeding approach cost per litre of milk under the tested conditions?',
    'How can beef finishing costs and weight gain be measured?',
    'What management practices improve dairy-goat performance?',
    'How do poultry systems compare in mortality, feed use and output?',
    'How can pig production costs and survival be monitored?',
  ];

  return (
    <Section className="bg-forest-50/60">
      <SectionHeading
        eyebrow="What We Investigate"
        title="Real questions, tested under real conditions."
        description="Demonstrations address practical questions — with costs and evidence clearly stated."
      />
      <div className="mt-8 grid gap-3 lg:grid-cols-2">
        {questions.map((q, i) => (
          <Reveal key={q} delay={i * 50}>
            <div className="flex items-start gap-3 rounded-xl border border-forest-100/70 bg-white p-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy-500 text-xs font-bold text-gold-300">
                Q{i + 1}
              </span>
              <p className="text-sm text-dark-text/85 text-pretty">{q}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="mt-10 card overflow-hidden p-6 sm:p-8">
          <h3 className="font-display text-lg font-bold text-dark-text">Demonstration detail layout</h3>
          <p className="mt-2 text-sm text-muted-text">Each demonstration is documented with a consistent structure:</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'The challenge being addressed',
              'The solution being demonstrated',
              'The intended user',
              'Price and operating requirements (where confirmed)',
              'Available evidence and known limitations',
              'The demonstration method',
              'Results and follow-up information (where available)',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-lg bg-forest-50/60 p-3 text-sm text-dark-text/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                {item}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-lg border border-gold-200 bg-gold-50/60 p-4">
            <p className="text-sm text-dark-text/80">
              <span className="font-semibold">Evidence transparency:</span> We clearly distinguish
              supplier claims, early trials and independently verified findings. We never fabricate
              measured results.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function ExchangeContent() {
  const { opportunities: opps } = useOpportunities();
  const { opportunityCategories: oppCats } = useOpportunityCategories();
  const needs = [
    'Buyers seeking reliable livestock products',
    'Farmers seeking breeding or technical services',
    'Cooperatives seeking feed and equipment',
    'Businesses seeking distribution partners',
    'Counties seeking solutions to livestock challenges',
    'Youth entrepreneurs seeking customers and suppliers',
  ];
  const offers = [
    'Products and services',
    'Breeding and technical services',
    'Feed and farm technologies',
    'Livestock products and supply capacity',
    'Processing, collection and distribution infrastructure',
    'Verified enterprise and investment opportunities',
  ];

  return (
    <Section className="bg-forest-50/60">
      <div className="grid gap-10 lg:grid-cols-2">
        <Reveal>
          <div className="card h-full p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600 text-gold-300 font-display font-bold">N</span>
              <h3 className="font-display text-lg font-bold text-dark-text">What the sector needs</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {needs.map((n) => (
                <li key={n} className="flex items-start gap-2.5 text-sm text-dark-text/85">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="card h-full p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-300 text-forest-700 font-display font-bold">O</span>
              <h3 className="font-display text-lg font-bold text-dark-text">What the sector offers</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {offers.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm text-dark-text/85">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Sample opportunity listings */}
      <Reveal>
        <div className="mt-10">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-dark-text">Sample opportunity listings</h3>
            <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">Sample records</span>
          </div>
          <p className="mt-1.5 text-sm text-muted-text">
            These are clearly labelled sample records for design testing. They are not live opportunities.
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {opps.slice(0, 4).map((opp) => (
              <div key={opp.id} className="card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${opp.type === 'need' ? 'bg-forest-50 text-forest-700' : 'bg-gold-100 text-gold-700'}`}>
                      {opp.type === 'need' ? 'Need' : 'Offer'}
                    </span>
                    <h4 className="mt-2 font-display text-sm font-bold text-dark-text">{opp.title}</h4>
                  </div>
                  <span className="shrink-0 rounded-md bg-navy-50 px-2 py-1 text-[10px] font-semibold text-navy-500">{opp.status}</span>
                </div>
                <p className="mt-2 text-xs text-muted-text">{opp.category} · {opp.location}</p>
                <p className="mt-2 text-sm text-dark-text/75 text-pretty">{opp.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {oppCats.slice(0, 6).map((cat) => (
              <span key={cat} className="rounded-full border border-forest-100 bg-white px-3 py-1 text-xs font-medium text-muted-text">{cat}</span>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function LedgerContent() {
  const milestones = [
    { label: 'Before the event', desc: 'Baseline assessment and identified needs recorded.', status: 'Baseline' },
    { label: 'Day 30', desc: 'Service delivery, initial implementation and referrals tracked.', status: 'Implementation' },
    { label: 'Day 90', desc: 'Adoption, active businesses and early performance indicators.', status: 'Adoption' },
    { label: 'Day 180', desc: 'Enterprise and commercial outcomes, production changes, lessons.', status: 'Outcomes' },
    { label: 'Beyond 180 days', desc: 'Longer-term breeding and biological results where relevant.', status: 'Long-term' },
  ];

  const metrics = [
    'Farmers and enterprises assessed',
    'Technical services completed',
    'Recommendations adopted',
    'Youth enterprises launched and still operating',
    'Commercial agreements fulfilled',
    'Jobs and revenue documented',
    'Production and cost changes measured',
    'Follow-up coverage',
    'Evidence verification status',
  ];

  return (
    <Section className="bg-forest-50/60">
      <SectionHeading
        eyebrow="Follow-Up Timeline"
        title="Five milestones. From baseline to beyond 180 days."
      />

      <div className="mt-10">
        <div className="relative space-y-6 border-l-2 border-forest-100 pl-8">
          {milestones.map((m, i) => (
            <Reveal key={m.label} delay={i * 80}>
              <div className="relative">
                <div className="absolute -left-[41px] flex h-10 w-10 items-center justify-center rounded-full border-2 border-forest-200 bg-white">
                  <span className="font-display text-xs font-bold text-forest-700">{i + 1}</span>
                </div>
                <div className="card p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-dark-text">{m.label}</h3>
                    <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-700">{m.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-text text-pretty">{m.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal>
        <div className="mt-12 card overflow-hidden p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <h3 className="font-display text-lg font-bold text-dark-text">Dashboard metrics</h3>
            <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">Pending pilot data</span>
          </div>
          <div className="grid grid-cols-2 gap-4 py-6 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric} className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4 text-center">
                <p className="font-display text-2xl font-extrabold text-muted-text/40">—</p>
                <p className="mt-1 text-[11px] font-medium text-muted-text">{metric}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-forest-50 p-4 text-center">
            <p className="text-sm text-muted-text">
              County results will be published here after programme assessment and verification.
              Self-reported information is distinguished from verified results.
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
