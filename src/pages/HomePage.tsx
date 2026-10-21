import {
  ArrowRight,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  Users,
  Dna,
  Wheat,
  Stethoscope,
  Cpu,
  Factory,
  Banknote,
  Building2,
  GraduationCap,
  FlaskConical,
  Handshake,
  Rocket,
  ClipboardCheck,
  TrendingUp,
  AlertCircle,
  Check,
} from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section, Reveal, SectionHeading } from '@/components/Section';
import { EMBU_EVENT } from '@/data/programmes';
import { LIVESTOCK_SYSTEMS } from '@/data/livestockSystems';
import { PARTNER_CATEGORIES } from '@/data/partners';
import type { LucideIcon } from 'lucide-react';

export function HomePage() {
  return (
    <>
      <Hero />
      <NeedsToSolutionsSection />
      <EcosystemSection />
      <LivestockSystemsSection />
      <FollowUpSection />
      <ScheduleSection />
      <ParticipationSection />
      <FinalCTASection />
    </>
  );
}

/* ─── 1. HERO — split layout with needs-vs-providers visual ─── */

const FARMER_NEEDS = [
  'Better breeding & genetics',
  'Effective feeding & nutrition',
  'Animal health & veterinary care',
  'Equipment & farm technology',
  'Buyers, markets & offtake',
];

const EXHIBITOR_PROVIDES = [
  'Breeding & AI services',
  'Feed & nutrition solutions',
  'Veterinary & technical services',
  'Technology & equipment',
  'Markets, finance & enterprise support',
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-800">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/30255159/pexels-photo-30255159.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1920"
          alt="Aerial view of lush green patchwork farmland in Mau Narok, Kenya"
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900/90 via-forest-800/70 to-forest-700/30" />
      </div>

      <div className="container-content relative grid min-h-[88vh] items-center gap-12 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
        {/* Left — headline & copy */}
        <div className="max-w-2xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-300/30 bg-gold-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Kenyan Farmers Exhibition
            </div>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05] text-balance">
              Beyond the Exhibition.
              <br />
              <span className="text-gold-300">Into Real Livestock Progress.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ivory/85 text-pretty">
              We connect livestock farmers, young entrepreneurs, solution providers, buyers, experts
              and institutions around practical livestock needs and opportunities. Through our county
              exhibitions and 180-day follow-up, we help turn introductions into working relationships
              and track what progress follows.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button onClick={() => navigate('/events')} className="btn-gold">
                Join the Next County Exhibition
                <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => navigate('/programmes')} className="btn-outline-light">
                Explore the Five Livestock Programmes
              </button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-8 flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 backdrop-blur-sm">
              <Calendar className="h-5 w-5 shrink-0 text-gold-300" />
              <p className="text-sm text-ivory/85">
                <span className="font-semibold text-white">Two major editions every year — July and December</span> —
                each followed by a 180-day results and follow-up cycle.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right — needs vs providers visual */}
        <Reveal delay={350}>
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <img
                src="https://images.pexels.com/photos/35767877/pexels-photo-35767877.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
                alt="Rural livestock market scene with Ankole-Watusi cattle and people engaged in trade"
                className="aspect-[4/5] w-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/40 to-transparent" />
            </div>

            {/* Floating matching panel */}
            <div className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
              <div className="grid gap-3 rounded-2xl border border-gold-300/25 bg-forest-900/85 p-4 backdrop-blur-md sm:grid-cols-[1fr_auto_1fr] sm:gap-2 sm:p-5">
                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-300">
                    Farmers Need
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {FARMER_NEEDS.map((need) => (
                      <li key={need} className="flex items-start gap-1.5 text-[11px] leading-snug text-ivory/90">
                        <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-gold-300" />
                        {need}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-center sm:flex-col">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-300/40 bg-forest-700/80 text-gold-300">
                    <ArrowRight className="h-4 w-4 sm:rotate-90" />
                  </div>
                </div>

                <div className="rounded-xl bg-white/5 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gold-300">
                    Exhibitors Provide
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {EXHIBITOR_PROVIDES.map((prov) => (
                      <li key={prov} className="flex items-start gap-1.5 text-[11px] leading-snug text-ivory/90">
                        <span className="mt-0.5 h-1 w-1 shrink-0 rounded-full bg-forest-200" />
                        {prov}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-ivory to-transparent" />
    </section>
  );
}

/* ─── 2. NEEDS-TO-SOLUTIONS — structured meeting point ─── */

function NeedsToSolutionsSection() {
  return (
    <Section className="bg-ivory">
      <SectionHeading
        eyebrow="The Meeting Point"
        title="What Farmers Need. What the Livestock Ecosystem Can Provide."
        description="The exhibition creates a structured meeting point between real needs and relevant solutions — not a casual walk through stalls. These are examples of potential connections, not confirmed participants or guaranteed services."
        align="center"
      />

      <div className="mt-14">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal>
            <div className="card h-full border-forest-100 p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-forest-700">Farmers &amp; Cooperatives Need</h3>
              <ul className="mt-5 space-y-3">
                {FARMER_NEEDS.map((need) => (
                  <li key={need} className="flex items-start gap-2.5 text-sm text-dark-text/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-500" />
                    {need}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex items-center justify-center py-2 lg:py-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-600 text-gold-300 shadow-lg">
                <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="card h-full border-gold-200 p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-gold-600">Exhibitors &amp; Providers Offer</h3>
              <ul className="mt-5 space-y-3">
                {EXHIBITOR_PROVIDES.map((prov) => (
                  <li key={prov} className="flex items-start gap-2.5 text-sm text-dark-text/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                    {prov}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={300}>
          <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50/60 p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
              <p className="text-sm text-dark-text/80">
                <span className="font-semibold">These are examples of potential connections.</span> We do
                not present them as confirmed participating organisations, signed partnerships or
                guaranteed services. Actual connections depend on the specific edition, exhibitors
                present and farmer needs identified.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ─── 3. CONNECTED LIVESTOCK ECOSYSTEM ─── */

interface EcosystemNode {
  name: string;
  icon: LucideIcon;
  role: string;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  { name: 'Livestock farmers & organisations', icon: Users, role: 'Bring real production needs and seek practical solutions.' },
  { name: 'Young livestock entrepreneurs', icon: Rocket, role: 'Build enterprises across the livestock value chain.' },
  { name: 'Breeders & genetics providers', icon: Dna, role: 'Provide breeding stock, AI services and genetic expertise.' },
  { name: 'Feed producers & nutrition experts', icon: Wheat, role: 'Supply feed, fodder and nutrition knowledge.' },
  { name: 'Veterinarians, researchers & experts', icon: Stethoscope, role: 'Deliver health services, diagnostics and technical input.' },
  { name: 'Equipment suppliers & technology innovators', icon: Cpu, role: 'Provide farm technology, equipment and digital tools.' },
  { name: 'Buyers, processors & distributors', icon: Factory, role: 'Create market access and offtake for livestock products.' },
  { name: 'Financial institutions & investors', icon: Banknote, role: 'Support eligible enterprises with financing pathways.' },
  { name: 'Government, extension & development partners', icon: Building2, role: 'Support reach, policy alignment and impact measurement.' },
];

function EcosystemSection() {
  return (
    <Section className="bg-forest-700 text-ivory">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow-gold">
          <span className="h-px w-6 bg-current opacity-40" />
          The Connected Ecosystem
        </p>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">
          Value flows in every direction.
        </h2>
        <p className="mt-4 text-lg text-ivory/80 text-pretty">
          Exhibitors find customers. Farmers find solutions. Buyers discover suppliers. Researchers
          connect innovations to users. Institutions identify enterprises and collaboration
          opportunities.
        </p>
      </div>

      <div className="mt-14">
        {/* Centre hub label (desktop only) */}
        <div className="hidden lg:block">
          <div className="relative mx-auto max-w-4xl">
            <div className="relative z-10 mx-auto mb-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-gold-300/40 bg-forest-800 text-center shadow-2xl">
              <Sparkles className="h-6 w-6 text-gold-300" />
              <span className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-gold-300">Ecosystem</span>
              <span className="text-[9px] text-ivory/60">Hub</span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {ECOSYSTEM_NODES.map((node, i) => {
                const Icon = node.icon;
                return (
                  <Reveal key={node.name} delay={i * 70}>
                    <div className="group rounded-2xl border border-gold-300/20 bg-forest-800/60 p-4 backdrop-blur-sm transition-all hover:border-gold-300/40 hover:bg-forest-800">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-700 text-gold-300 transition-colors group-hover:bg-gold-300 group-hover:text-forest-700">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="font-display text-[13px] font-bold leading-tight text-white">{node.name}</h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-ivory/65 text-pretty">{node.role}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile — stacked grid */}
        <div className="lg:hidden">
          <div className="grid gap-3 sm:grid-cols-2">
            {ECOSYSTEM_NODES.map((node, i) => {
              const Icon = node.icon;
              return (
                <Reveal key={node.name} delay={i * 50}>
                  <div className="rounded-xl border border-gold-300/20 bg-forest-800/60 p-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-700 text-gold-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-[13px] font-bold leading-tight text-white">{node.name}</h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/65 text-pretty">{node.role}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="mt-10 text-center">
            <button onClick={() => navigate('/partner')} className="btn-gold">
              See How to Join the Ecosystem
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ─── 4. FIVE LIVESTOCK SYSTEMS ─── */

function LivestockSystemsSection() {
  return (
    <Section className="bg-white">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Five Livestock Systems"
          title="Five systems. Species-specific needs."
          description="Each livestock system has its own genetics, feeding, health and market requirements. We do not treat them as identical — we connect each to the right exhibition themes, needs and solutions."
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

/* ─── 5. 180-DAY FOLLOW-UP — visual pathway ─── */

const FOLLOWUP_STAGES = [
  {
    day: 'Day 0',
    title: 'Identify needs & connections',
    desc: 'Before and during the exhibition: identify livestock needs, capabilities, relevant participants and potential connections.',
    icon: ClipboardCheck,
  },
  {
    day: 'Day 1–30',
    title: 'Record introductions & next steps',
    desc: 'After the exhibition: record introductions made, agreed next steps and follow-up responsibilities where appropriate.',
    icon: Check,
  },
  {
    day: 'Day 30',
    title: 'Check contact & initial steps',
    desc: 'Check whether contact was established and initial next steps have begun.',
    icon: Users,
  },
  {
    day: 'Day 90',
    title: 'Assess progress & barriers',
    desc: 'Assess progress, barriers, adoption or active business and technical relationships.',
    icon: TrendingUp,
  },
  {
    day: 'Day 180',
    title: 'Record evidence of outcomes',
    desc: 'Record available evidence of outcomes. Identify unresolved needs, further opportunities and lessons.',
    icon: FlaskConical,
  },
];

function FollowUpSection() {
  return (
    <Section className="bg-navy-500 text-ivory">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow-gold">
          <span className="h-px w-6 bg-current opacity-40" />
          The 180-Day Follow-Up
        </p>
        <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">
          The exhibition is the starting point. Follow-up is where progress happens.
        </h2>
        <p className="mt-4 text-lg text-ivory/80 text-pretty">
          After each county edition, structured follow-up tracks introductions, next steps and
          outcomes over six months — distinguishing verified results from activities and intentions.
        </p>
      </div>

      <div className="mt-14">
        {/* Desktop — horizontal pathway */}
        <div className="hidden lg:block">
          <div className="relative">
            <div className="absolute left-0 right-0 top-7 h-0.5 bg-gradient-to-r from-gold-300/20 via-gold-300/50 to-gold-300/20" />
            <div className="relative grid grid-cols-5 gap-4">
              {FOLLOWUP_STAGES.map((stage, i) => {
                const Icon = stage.icon;
                return (
                  <Reveal key={stage.day} delay={i * 120}>
                    <div className="flex flex-col items-center text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold-300/40 bg-navy-600 text-gold-300 shadow-lg">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="mt-3 rounded-full bg-gold-300/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-300">
                        {stage.day}
                      </span>
                      <h3 className="mt-3 font-display text-sm font-bold leading-tight text-white">{stage.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-ivory/65 text-pretty">{stage.desc}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <div className="lg:hidden">
          <div className="relative space-y-6 border-l border-gold-300/30 pl-8">
            {FOLLOWUP_STAGES.map((stage, i) => {
              const Icon = stage.icon;
              return (
                <Reveal key={stage.day} delay={i * 80}>
                  <div className="relative">
                    <div className="absolute -left-[41px] flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold-300/40 bg-navy-600 text-gold-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full bg-gold-300/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-300">
                      {stage.day}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-white">{stage.title}</h3>
                    <p className="mt-1.5 text-sm text-ivory/65 text-pretty">{stage.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>

      <Reveal>
        <div className="mt-10 rounded-2xl border border-gold-300/20 bg-navy-600/60 p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
            <p className="text-sm text-ivory/80">
              <span className="font-semibold text-gold-300">Honest measurement.</span> We distinguish
              verified outcomes from activities, intentions and outstanding follow-up. We do not invent
              statistics, success rates or impact figures. Results are published only when evidence is
              ready.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="mt-8 text-center">
          <button onClick={() => navigate('/results')} className="btn-gold">
            See How We Measure Impact
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </Reveal>
    </Section>
  );
}

/* ─── 6. SCHEDULE — July & December editions ─── */

const EDITIONS = [
  {
    month: 'July',
    title: 'July County Edition',
    desc: 'The first major exhibition of the year. Farmers, exhibitors, buyers and service providers gather for a full day of programme sessions, demonstrations and connections — followed by 180 days of structured follow-up.',
    status: 'Planning',
  },
  {
    month: 'December',
    title: 'December County Edition',
    desc: 'The second major exhibition of the year. Building on lessons from the July edition and its follow-up cycle, the December edition connects a new round of participants and continues the 180-day results ledger.',
    status: 'Confirmed',
  },
];

function ScheduleSection() {
  return (
    <Section className="bg-ivory">
      <SectionHeading
        eyebrow="County Exhibition Schedule"
        title="Two major editions every year. Six months of follow-up."
        description="July and December. Each edition is the starting point for a 180-day results and follow-up cycle — not a one-day event with no follow-through."
        align="center"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {EDITIONS.map((edition, i) => (
          <Reveal key={edition.month} delay={i * 120}>
            <div className="card h-full overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-extrabold text-forest-700">{edition.month}</span>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  edition.status === 'Confirmed'
                    ? 'bg-forest-50 text-forest-700'
                    : 'bg-gold-100 text-gold-700'
                }`}>
                  {edition.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-dark-text">{edition.title}</h3>
              <p className="mt-3 text-sm text-muted-text text-pretty">{edition.desc}</p>
              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-forest-600">
                <Calendar className="h-4 w-4" />
                Followed by 180-day results &amp; follow-up cycle
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Featured upcoming event */}
      <Reveal>
        <div className="mt-10 overflow-hidden rounded-3xl border border-forest-100/70 bg-white shadow-sm">
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                <Sparkles className="h-3.5 w-3.5" /> Featured · {EMBU_EVENT.county}
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-dark-text text-balance">{EMBU_EVENT.title}</h3>
              <p className="mt-3 text-lg italic text-forest-600 text-pretty">“{EMBU_EVENT.theme}”</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <ScheduleDetail icon={Calendar} label="Date" value={EMBU_EVENT.date} />
                <ScheduleDetail icon={Clock} label="Time" value={EMBU_EVENT.time} />
                <ScheduleDetail icon={MapPin} label="Venue" value={EMBU_EVENT.venue} />
                <ScheduleDetail icon={Sparkles} label="Status" value="Confirmed details" />
              </div>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button onClick={() => navigate('/events')} className="btn-primary">
                  Register to attend
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => navigate('/get-involved')} className="btn-outline">
                  Exhibit at this event
                </button>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="https://images.pexels.com/photos/38907970/pexels-photo-38907970.jpeg?auto=compress&cs=tinysrgb&h=600&w=800"
                alt="Agricultural event showcasing equipment outdoors"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/50 to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-forest-900/70 px-4 py-2.5 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-300">{EMBU_EVENT.county}</p>
                <p className="font-display text-sm font-bold text-white">{EMBU_EVENT.venue}</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function ScheduleDetail({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-forest-100/70 bg-ivory p-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-text">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-dark-text">{value}</p>
      </div>
    </div>
  );
}

/* ─── 7. PARTICIPATION PATHWAYS ─── */

const PARTICIPATION_ROUTES = [
  { title: 'Participate as a farmer', to: '/get-involved', desc: 'Register your farm for the Performance Passport and connect to relevant solutions.', icon: Users },
  { title: 'Build a youth enterprise', to: '/youth-enterprise', desc: 'Apply to the Youth Livestock Enterprise Launchpad and build a livestock business.', icon: Rocket },
  { title: 'Exhibit your solutions', to: '/get-involved', desc: 'Register as an exhibitor and showcase products, services or demonstrations.', icon: Building2 },
  { title: 'Become a partner', to: '/partner', desc: 'Partner as a county, institution, buyer, investor or development organisation.', icon: Handshake },
  { title: 'Post a market opportunity', to: '/get-involved', desc: 'List a need or offer on the Deals & Opportunities Exchange.', icon: Factory },
  { title: 'Support youth as a mentor', to: '/partner', desc: 'Mentor young livestock entrepreneurs through the Youth Launchpad.', icon: GraduationCap },
];

function ParticipationSection() {
  return (
    <Section className="bg-white">
      <SectionHeading
        eyebrow="Participation Pathways"
        title="Multiple ways to take part."
        description="Whether you raise livestock, sell solutions, buy products, invest in enterprises or support development — there is a route into the programme for you."
        align="center"
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PARTICIPATION_ROUTES.map((route, i) => {
          const Icon = route.icon;
          return (
            <Reveal key={route.title} delay={i * 60}>
              <button
                onClick={() => navigate(route.to)}
                className="group flex h-full w-full flex-col rounded-2xl border border-forest-100/70 bg-ivory p-6 text-left transition-all hover:border-forest-200 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-50 text-forest-600 transition-colors group-hover:bg-forest-600 group-hover:text-gold-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-dark-text">{route.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-text text-pretty">{route.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-forest-600 transition-transform group-hover:translate-x-1">
                  Get started <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Reveal>
        <div className="mt-12">
          <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-muted-text">
            Partner categories we work with
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {PARTNER_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <span
                  key={cat.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-forest-100 bg-white px-3.5 py-1.5 text-xs font-medium text-dark-text/80"
                >
                  <Icon className="h-3.5 w-3.5 text-forest-500" />
                  {cat.name}
                </span>
              );
            })}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ─── 8. FINAL CTA ─── */

function FinalCTASection() {
  return (
    <section className="relative overflow-hidden bg-forest-800">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/38296529/pexels-photo-38296529.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
          alt="Cattle grazing in green hills"
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-forest-900/95 via-forest-800/85 to-navy-500/80" />
      </div>

      <div className="container-content relative py-20 lg:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl text-balance">
            The exhibition brings the ecosystem together. Follow-up establishes what progress follows.
          </h2>
          <p className="mt-5 text-lg text-ivory/80 text-pretty">
            Participate, exhibit or partner — and be part of a programme that measures what actually
            changes after the exhibition ends.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { title: 'Participate', to: '/get-involved', desc: 'Register your farm or apply as a young entrepreneur.' },
              { title: 'Exhibit', to: '/get-involved', desc: 'Showcase your products, services or demonstrations.' },
              { title: 'Partner', to: '/partner', desc: 'Technical, commercial or development partnership.' },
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
