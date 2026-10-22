import { Eye, Goal, HeartHandshake, Sprout, Network, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Reveal, Section, SectionHeading } from '@/components/Section';
import { CTASection } from '@/components/Section';
import { useSiteProfile } from '@/lib/siteProfile';

export function AboutPage() {
  const profile = useSiteProfile();

  return (
    <>
      <PageHero
        eyebrow="About KFE"
        title={profile.name}
        description={profile.tagline}
        image={profile.logo_url}
      />

      {/* 1 — Who We Are */}
      <Section className="bg-ivory">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="rounded-3xl border border-forest-100 bg-white p-7 shadow-sm sm:p-10">
              <p className="eyebrow"><span className="h-px w-6 bg-current opacity-40" /> Who we are</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl">A practical platform for Kenya's agricultural future.</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-text text-pretty">{profile.about}</p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 2 — Vision & Mission */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="Our Direction"
          eyebrowGold
          title="The vision and mission driving everything we do."
          description="Two clear statements guide KFE — what we are working toward, and how we get there."
          align="center"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal>
            <ProfileCard icon={Eye} title="Our Vision" text={profile.vision} />
          </Reveal>
          <Reveal delay={120}>
            <ProfileCard icon={Goal} title="Our Mission" text={profile.mission} />
          </Reveal>
        </div>
      </Section>

      {/* 3 — Our Approach */}
      <Section className="bg-forest-700 text-ivory">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow-gold"><span className="h-px w-6 bg-current opacity-40" /> Our Approach</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">More than an exhibition day.</h2>
          <p className="mt-4 text-lg text-ivory/80 text-pretty">KFE is built around three principles that turn a one-day event into lasting agricultural progress.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {APPROACH_ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="h-full rounded-2xl border border-gold-300/20 bg-forest-800/60 p-6 backdrop-blur-sm transition-all hover:border-gold-300/40 hover:bg-forest-800">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-700 text-gold-300">
                  <item.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70 text-pretty">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4 — The KFE Difference */}
      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="Why KFE"
          title="What makes KFE different."
          description="We connect real needs to real solutions and stay engaged long after the exhibition tents come down."
          align="center"
        />
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="grid gap-5 sm:grid-cols-2">
            {DIFFERENCE_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={i * 80}>
                <div className="flex h-full items-start gap-4 rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-50 text-gold-600">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-dark-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-text text-pretty">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={300}>
          <div className="mt-8 rounded-2xl border border-gold-200 bg-gold-50 p-6">
            <HeartHandshake className="h-6 w-6 text-gold-700" />
            <h3 className="mt-4 font-display text-lg font-bold text-dark-text">Empowering the nation's farmer</h3>
            <p className="mt-2 text-sm leading-relaxed text-dark-text/75">KFE brings farmers, solution providers, buyers, institutions and young entrepreneurs into one connected ecosystem, then keeps the conversation moving beyond the exhibition day.</p>
          </div>
        </Reveal>
      </Section>

      <CTASection
        title="Ready to be part of it?"
        description="Join the next county exhibition or explore partnership opportunities."
        primary={{ label: 'Get Involved', to: '/get-involved' }}
        secondary={{ label: 'Partner With Us', to: '/partner' }}
      />
    </>
  );
}

function ProfileCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="h-full rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
      <Icon className="h-6 w-6 text-forest-600" />
      <h3 className="mt-4 font-display text-xl font-bold text-dark-text">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-text text-pretty">{text}</p>
    </div>
  );
}

interface ApproachItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

const APPROACH_ITEMS: ApproachItem[] = [
  {
    icon: Network,
    title: 'Connect the Ecosystem',
    text: 'Farmers, exhibitors, buyers, experts, institutions and young entrepreneurs meet in one structured space — not a casual walk through stalls.',
  },
  {
    icon: ShieldCheck,
    title: 'Proof Before Promotion',
    text: 'We showcase solutions that work in real Kenyan conditions, with honest data on costs and results rather than marketing claims.',
  },
  {
    icon: TrendingUp,
    title: 'Follow-Up That Lasts',
    text: 'A 180-day results cycle tracks what actually changes after the exhibition. The event is the beginning, not the end.',
  },
];

interface DifferenceItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

const DIFFERENCE_ITEMS: DifferenceItem[] = [
  {
    icon: Sprout,
    title: 'Species-Specific Focus',
    text: 'Each livestock system — dairy, beef, goats, poultry, pigs — has its own genetics, feeding and market needs. We treat them differently.',
  },
  {
    icon: Network,
    title: 'Real Needs, Real Solutions',
    text: 'We map what farmers actually need against what exhibitors genuinely provide, creating meaningful connections.',
  },
  {
    icon: TrendingUp,
    title: 'Results Tracking',
    text: 'The 180-Day County Livestock Results Ledger measures progress after the exhibition, holding the ecosystem accountable.',
  },
  {
    icon: HeartHandshake,
    title: 'Youth at the Centre',
    text: 'Young entrepreneurs are not spectators — they are supported to build real livestock enterprises through the Youth Launchpad.',
  },
];
