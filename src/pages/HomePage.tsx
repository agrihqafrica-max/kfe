import { ArrowRight, Calendar, MapPin, Clock, Sparkles } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section, Reveal, SectionHeading } from '@/components/Section';
import { PROGRAMMES, CONNECT_STEPS, EMBU_EVENT } from '@/data/programmes';
import { LIVESTOCK_SYSTEMS } from '@/data/livestockSystems';
import { YOUTH_OPPORTUNITIES, PARTNER_CATEGORIES } from '@/data/partners';

export function HomePage() {
  return (
    <>
      <Hero />
      <FiveProgrammesSection />
      <ConnectProcessSection />
      <LivestockSystemsSection />
      <YouthSpotlightSection />
      <EventSection />
      <PartnersSection />
      <ResultsPreviewSection />
      <FinalCTASection />
    </>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-forest-800">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/30255159/pexels-photo-30255159.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Aerial view of lush green patchwork farmland in Mau Narok, Kenya"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900/85 via-forest-800/65 to-forest-700/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-forest-900/20" />
      </div>

      <div className="container-content relative flex min-h-[88vh] flex-col justify-center py-24">
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Kenyan Farmers & Exhibition
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl lg:leading-[1.05] text-balance">
              Beyond the Exhibition.
              <br />
              <span className="text-gold-300">Into Real Livestock Progress.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/85 text-pretty">
              We connect livestock farmers and young entrepreneurs to better breeding, feeding,
              technology, technical expertise, markets and enterprise opportunities — and follow up
              to measure what changes.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={() => navigate('/programmes')} className="btn-gold">
                Explore Our Five Programmes
                <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate('/events')} className="btn-outline-light">
                Join the Next County Exhibition
              </button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm">
              <Calendar className="h-5 w-5 shrink-0 text-gold-300" />
              <p className="text-sm text-ivory/85">
                <span className="font-semibold text-white">July and December editions</span> —
                each followed by a structured 180-day cycle tracking support, commitments, referrals and results for participants and wider communities.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-ivory to-transparent" />
    </section>
  );
}

function FiveProgrammesSection() {
  return (
    <Section id="programmes" className="bg-ivory">
      <SectionHeading
        eyebrow="The Five Programmes"
        title="One operating system for livestock-sector results."
        description="Five connected programmes that diagnose needs, develop enterprises, demonstrate solutions, connect participants to markets, and verify what actually changes."
      />

      <div className="mt-14 space-y-8 lg:space-y-12">
        {PROGRAMMES.map((programme, index) => {
          const Icon = programme.icon;
          const reversed = index % 2 === 1;

          return (
            <Reveal key={programme.slug}>
              <article className="group grid overflow-hidden rounded-3xl border border-forest-100/70 bg-white shadow-sm lg:grid-cols-2">
                <div className={`relative h-64 overflow-hidden lg:h-auto ${reversed ? 'lg:order-2' : ''}`}>
                  <img
                    src={programme.image}
                    alt={programme.shortName}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent" />
                  <div className="absolute left-5 top-5 flex items-center gap-3 rounded-xl border border-white/20 bg-forest-900/60 px-4 py-2.5 backdrop-blur-md">
                    <Icon className="h-5 w-5 text-gold-300" />
                    <span className="font-display text-sm font-bold text-white">
                      Programme {programme.number}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-500">
                    {programme.shortName}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-dark-text sm:text-[1.75rem] text-balance">
                    {programme.headline}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-text text-pretty">
                    {programme.tagline}
                  </p>

                  <div className="mt-6 grid gap-2 sm:grid-cols-2">
                    {programme.keyPoints.map((point) => (
                      <div key={point} className="flex items-start gap-2 text-sm text-dark-text/80">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                        {point}
                      </div>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigate(programme.ctaPrimary.to)}
                      className="btn-primary"
                    >
                      {programme.ctaPrimary.label}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    {programme.ctaSecondary && (
                      <button
                        onClick={() => navigate(programme.ctaSecondary!.to)}
                        className="btn-ghost"
                      >
                        {programme.ctaSecondary.label}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function ConnectProcessSection() {
  return (
    <Section className="bg-forest-700 text-ivory">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow-gold">
          <span className="h-px w-6 bg-current opacity-40" />
          How It Connects
        </p>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">
          Diagnose → Develop → Demonstrate → Connect → Verify
        </h2>
        <p className="mt-4 text-lg text-ivory/80 text-pretty">
          The five programmes work as one connected system — not five isolated projects.
        </p>
      </div>

      <div className="mt-14 hidden lg:block">
        <div className="relative">
          <div className="absolute left-0 right-0 top-7 h-px bg-gold-300/30" />
          <div className="relative grid grid-cols-5 gap-4">
            {CONNECT_STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.verb} delay={i * 100}>
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-300/40 bg-forest-800 text-gold-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{step.verb}</h3>
                    <p className="mt-2 text-sm text-ivory/70 text-pretty">{step.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 lg:hidden">
        <div className="relative space-y-8 border-l border-gold-300/30 pl-8">
          {CONNECT_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.verb} delay={i * 80}>
                <div className="relative">
                  <div className="absolute -left-[41px] flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold-300/40 bg-forest-800 text-gold-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{step.verb}</h3>
                  <p className="mt-1.5 text-sm text-ivory/70 text-pretty">{step.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function LivestockSystemsSection() {
  return (
    <Section className="bg-white">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Livestock Systems"
          title="Five systems. Species-specific needs."
          description="Each livestock system has its own genetics, feeding, health and market requirements. We do not treat them as identical."
        />
        <button onClick={() => navigate('/livestock-systems')} className="btn-outline shrink-0">
          All systems
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {LIVESTOCK_SYSTEMS.map((system, i) => {
          const Icon = system.icon;
          const isLarge = i === 0;
          return (
            <Reveal key={system.slug} delay={i * 80}>
              <button
                onClick={() => navigate(`/livestock-systems/${system.slug}`)}
                className={`group relative block h-full w-full overflow-hidden rounded-2xl text-left ${
                  isLarge ? 'sm:col-span-2 lg:row-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className={`relative ${isLarge ? 'h-80 lg:h-full lg:min-h-[440px]' : 'h-56'}`}>
                  <img
                    src={system.image}
                    alt={system.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/20 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-300/90 text-forest-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">{system.shortName}</h3>
                  </div>
                  {isLarge && (
                    <p className="mt-3 max-w-md text-sm text-ivory/85 text-pretty">{system.tagline}</p>
                  )}
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 opacity-0 transition-opacity group-hover:opacity-100">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function YouthSpotlightSection() {
  return (
    <Section className="bg-navy-500 text-ivory">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div>
            <p className="eyebrow-gold">
              <span className="h-px w-6 bg-current opacity-40" />
              Youth Enterprise Spotlight
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">
              The Next Generation of Livestock Businesses Starts Here.
            </h2>
            <p className="mt-5 text-lg text-ivory/80 text-pretty">
              Young people identify real commercial opportunities in the livestock sector, build
              practical business proposals, connect with experienced mentors, and reach buyers and
              eligible support programmes.
            </p>

            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {YOUTH_OPPORTUNITIES.slice(0, 6).map((opp) => (
                <div key={opp.title} className="flex items-start gap-2.5 text-sm text-ivory/85">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                  <span className="font-medium">{opp.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate('/get-involved')} className="btn-gold">
                Apply for the Youth Programme
              </button>
              <button onClick={() => navigate('/partner')} className="btn-outline-light">
                Become a Mentor
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/32707546/pexels-photo-32707546.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
              alt="A young herder leads cattle through a lush green field in Kenya"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-gold-300/30 bg-navy-600/90 p-5 backdrop-blur-md sm:block">
              <p className="font-display text-2xl font-extrabold text-gold-300">No false promises</p>
              <p className="mt-1 max-w-[200px] text-xs text-ivory/70">
                We do not guarantee financing or success. We prepare, connect and follow up.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function EventSection() {
  return (
    <Section className="bg-ivory">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <Reveal>
          <div>
            <p className="eyebrow">
              <span className="h-px w-6 bg-current opacity-40" />
              Upcoming County Edition
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">
              {EMBU_EVENT.title}
            </h2>
            <p className="mt-4 text-lg italic text-forest-600 text-pretty">
              “{EMBU_EVENT.theme}”
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <EventDetail icon={Calendar} label="Date" value={EMBU_EVENT.date} />
              <EventDetail icon={Clock} label="Time" value={EMBU_EVENT.time} />
              <EventDetail icon={MapPin} label="Venue" value={EMBU_EVENT.venue} />
              <EventDetail icon={Sparkles} label="Status" value="Confirmed details" />
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate('/events')} className="btn-primary">
                Register to attend
                <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate('/events')} className="btn-outline">
                Express interest in participating
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="https://images.pexels.com/photos/38907970/pexels-photo-38907970.jpeg?auto=compress&cs=tinysrgb&h=700&w=900"
              alt="Agricultural event showcasing equipment outdoors"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 to-transparent" />
            <div className="absolute bottom-5 left-5 rounded-xl border border-white/20 bg-forest-900/70 px-5 py-3 backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">{EMBU_EVENT.county}</p>
              <p className="font-display text-base font-bold text-white">{EMBU_EVENT.venue}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function EventDetail({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-forest-100/70 bg-white p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-text">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-dark-text">{value}</p>
      </div>
    </div>
  );
}

function PartnersSection() {
  return (
    <Section className="bg-white">
      <SectionHeading
        eyebrow="Partnerships"
        title="Working with the right partners."
        description="We work with — and seek to engage — organisations across the livestock sector. Each partner category plays a defined role in the programme."
        align="center"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PARTNER_CATEGORIES.slice(0, 9).map((partner, i) => {
          const Icon = partner.icon;
          return (
            <Reveal key={partner.name} delay={i * 60}>
              <div className="card h-full p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-[15px] font-bold text-dark-text">{partner.name}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-text text-pretty">{partner.role}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10 text-center">
        <button onClick={() => navigate('/partner')} className="btn-primary">
          Partner With the Programme
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </Section>
  );
}

function ResultsPreviewSection() {
  return (
    <Section className="bg-forest-50/60">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <Reveal>
          <div>
            <p className="eyebrow">
              <span className="h-px w-6 bg-current opacity-40" />
              Results & Accountability
            </p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">
              Results will be measured — and published when evidence is ready.
            </h2>
            <p className="mt-5 text-lg text-muted-text text-pretty">
              The 180-Day County Results Ledger follows each July and December edition, documenting commitments, referrals, opportunities, implementation, adoption, enterprise outcomes and production changes for attendees and wider communities reached. Until verified
              pilot data exists, we show an honest empty state rather than invented statistics.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button onClick={() => navigate('/results')} className="btn-primary">
                View County Results
              </button>
              <button onClick={() => navigate('/results')} className="btn-outline">
                How We Measure Impact
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="card overflow-hidden p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-text">County Results Ledger</p>
                <p className="font-display text-lg font-bold text-dark-text">Embu County — 2026</p>
              </div>
              <span className="rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">
                Pending
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-6 sm:grid-cols-3">
              {['Farmers assessed', 'Services completed', 'Enterprises launched', 'Agreements fulfilled', 'Jobs documented', 'Production changes'].map((metric) => (
                <div key={metric} className="rounded-xl border border-dashed border-gray-200 bg-gray-50/50 p-4 text-center">
                  <p className="font-display text-2xl font-extrabold text-muted-text/40">—</p>
                  <p className="mt-1 text-[11px] font-medium text-muted-text">{metric}</p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-forest-50 p-4 text-center">
              <p className="text-sm text-muted-text">
                County results will be published here after programme assessment and verification.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-forest-800">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/38296529/pexels-photo-38296529.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
          alt="Cattle grazing in the scenic green hills of Nigeria"
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900/95 via-forest-800/85 to-navy-500/80" />
      </div>

      <div className="container-content relative py-20 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl text-balance">
            Help Build a Stronger, More Connected Livestock Economy.
          </h2>
          <p className="mt-5 text-lg text-ivory/80 text-pretty">
            Three ways to take part — choose the route that fits you.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Participate as a farmer', to: '/get-involved', desc: 'Register your farm for the Performance Passport.' },
              { title: 'Build a youth enterprise', to: '/youth-enterprise', desc: 'Apply to the Youth Launchpad.' },
              { title: 'Become a partner', to: '/partner', desc: 'Technical, commercial or programme partnership.' },
            ].map((route) => (
              <button
                key={route.title}
                onClick={() => navigate(route.to)}
                className="group rounded-2xl border border-white/15 bg-white/5 p-6 text-left backdrop-blur-sm transition-all hover:border-gold-300/40 hover:bg-white/10"
              >
                <h3 className="font-display text-base font-bold text-white">{route.title}</h3>
                <p className="mt-2 text-sm text-ivory/70">{route.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 transition-transform group-hover:translate-x-1">
                  Get started <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
