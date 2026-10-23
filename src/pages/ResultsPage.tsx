import { TrendingUp, ClipboardCheck, ShieldCheck, CircleAlert as AlertCircle } from 'lucide-react';
import { PageHero, Section, Reveal, SectionHeading, CTASection } from '@/components/Section';

export function ResultsPage() {
  const milestones = [
    { label: 'Before the event', desc: 'Baseline assessment and identified needs recorded for each participant.', status: 'Baseline' },
    { label: 'Day 30', desc: 'Service delivery, initial implementation and referrals tracked.', status: 'Implementation' },
    { label: 'Day 90', desc: 'Adoption, active businesses and early performance indicators reviewed.', status: 'Adoption' },
    { label: 'Day 180', desc: 'Enterprise and commercial outcomes, production changes, lessons learned.', status: 'Outcomes' },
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

  const principles = [
    { icon: ClipboardCheck, title: 'Baseline first', desc: 'We record the starting position before any intervention so change can be measured.' },
    { icon: TrendingUp, title: 'Defined milestones', desc: 'Follow-up at Day 30, 90, 180 and beyond — not a single end-of-event survey.' },
    { icon: ShieldCheck, title: 'Verified vs self-reported', desc: 'We clearly distinguish self-reported information from independently verified results.' },
    { icon: AlertCircle, title: 'Honest about gaps', desc: 'We say when information is preliminary, incomplete or not yet available.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Results & Evidence"
        title="The Exhibition Ends. The Follow-Up Continues."
        description="July and December editions each begin a structured 180-day cycle. We track commitments, referrals, opportunities, support and outcomes for attendees and the wider communities reached — and publish results only when evidence is ready."
        image="https://images.pexels.com/photos/33567125/pexels-photo-33567125.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      {/* Measurement principles */}
      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="How We Measure"
          title="Four principles behind our results."
          description="Results are only useful if they are honest. These principles guide the 180-Day County Results Ledger after every July and December edition."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 80}>
                <div className="card h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-dark-text">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-text text-pretty">{p.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Timeline */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="Follow-Up Timeline"
          title="From each edition's baseline to beyond 180 days."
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
      </Section>

      {/* Dashboard empty state */}
      <Section className="bg-forest-50/60">
        <SectionHeading
          eyebrow="County Results Ledger"
          title="Embu County — 2026."
          description="Results will appear here after the July or December programme cycle has been assessed and verified."
          align="center"
        />

        <Reveal>
          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-xl shadow-forest-900/5">
            <div className="flex items-center justify-between border-b border-forest-100 bg-gradient-to-r from-forest-700 to-forest-600 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-gold-300">
                  <ClipboardCheck className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">County Results Dashboard</p>
                  <p className="font-display text-lg font-bold text-white">Embu County — Post-Event Follow-Up</p>
                </div>
              </div>
              <span className="flex items-center gap-2 rounded-full bg-gold-300/15 px-4 py-2 text-xs font-semibold text-gold-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-gold-300" />
                Pending pilot data
              </span>
            </div>

            <div className="grid grid-cols-2 gap-px bg-forest-50/80 sm:grid-cols-3">
              {metrics.map((metric, i) => (
                <div key={metric} className="group relative bg-white p-5 transition-colors hover:bg-forest-50/40">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-3xl font-extrabold text-forest-100">—</p>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-forest-50 text-[10px] font-bold text-forest-300">
                      {i + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] font-medium leading-snug text-muted-text text-pretty">{metric}</p>
                  <div className="mt-3 h-1 overflow-hidden rounded-full bg-forest-50">
                    <div className="h-full w-0 rounded-full bg-gradient-to-r from-forest-300 to-gold-300 transition-all duration-500 group-hover:w-1/4" />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 border-t border-forest-100 bg-gradient-to-r from-forest-50/60 to-gold-50/40 px-6 py-5 sm:px-8">
              <ShieldCheck className="h-5 w-5 shrink-0 text-forest-600" />
              <p className="text-sm text-muted-text text-pretty">
                County results will be published here after programme assessment and verification.
                Self-reported information is distinguished from verified results, and preliminary
                findings are clearly labelled.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mx-auto mt-6 max-w-4xl rounded-2xl border border-gold-200 bg-gradient-to-br from-gold-50 to-gold-50/40 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-200 text-gold-700">
                <AlertCircle className="h-4 w-4" />
              </span>
              <p className="text-sm text-dark-text/80 text-pretty">
                <span className="font-semibold">We do not fabricate results.</span> Until reliable
                pilot data exists, this dashboard honestly shows no numbers. When data arrives, every
                figure will indicate whether it is self-reported or independently verified.
              </p>
            </div>
          </div>
        </Reveal>
      </Section>

      <CTASection
        title="Want to see how your county could participate?"
        description="Partner with us to host a county edition and build a results ledger for your farmers."
        primary={{ label: 'Partner With Us', to: '/partner' }}
        secondary={{ label: 'See the Programmes', to: '/programmes' }}
      />
    </>
  );
}
