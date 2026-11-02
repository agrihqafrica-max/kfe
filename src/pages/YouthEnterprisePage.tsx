import { ArrowRight, Rocket, Lightbulb, Users, Banknote } from 'lucide-react';
import { navigate } from '@/components/Router';
import { Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { useYouthOpportunities } from '@/lib/useDatabaseData';

export function YouthEnterprisePage() {
  const { youthOpportunities } = useYouthOpportunities();
  const journey = [
    { icon: Lightbulb, title: 'Discover a market need', desc: 'Identify a real demand in the local livestock sector that a business could meet.' },
    { icon: Rocket, title: 'Develop a business concept', desc: 'Shape the idea into a practical, costed business proposal with a clear customer.' },
    { icon: Users, title: 'Validate customers and costs', desc: 'Test assumptions about demand, pricing, inputs and operating costs.' },
    { icon: Banknote, title: 'Connect and explore financing', desc: 'Link with mentors, service providers and eligible financing pathways — where they genuinely exist.' },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-forest-800 text-ivory">
        <div className="container-content grid gap-10 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16 lg:py-16">
          <Reveal>
            <div className="max-w-xl">
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                Youth Livestock Enterprise Launchpad
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl text-balance">
                The next generation of livestock businesses starts here.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ivory/80 text-pretty">
                A launch platform for young people building serious businesses across production,
                services, technology, processing and markets in Kenya's livestock economy.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button onClick={() => navigate('/get-involved')} className="btn-gold">
                  Register your interest <ArrowRight className="h-4 w-4" />
                </button>
                <span className="rounded-full border border-gold-300/30 bg-gold-300/10 px-3 py-2 text-xs font-semibold text-gold-300">
                  Launching soon
                </span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
              <img
                src="https://images.pexels.com/photos/17749483/pexels-photo-17749483.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400"
                alt="Young African livestock entrepreneurs tending cattle in a green pasture"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/75 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 font-display text-lg font-bold text-white sm:text-xl">
                Build the business. Serve the farmer. Grow the value chain.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Section className="bg-ivory">
        <SectionHeading
          eyebrow="The Journey"
          title="From idea to operating business."
          description="A structured pathway — not a one-off training event."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {journey.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={i * 80}>
                <div className="card h-full p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-600 text-gold-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="mt-4 text-xs font-bold uppercase tracking-wider text-gold-500">Step {i + 1}</p>
                  <h3 className="mt-1 font-display text-base font-bold text-dark-text">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-text text-pretty">{step.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Enterprise Opportunities"
          title="Real business areas young people can build."
          description="The Launchpad supports enterprises across the entire livestock value chain."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {youthOpportunities.map((opp, i) => (
            <Reveal key={opp.title} delay={i * 50}>
              <div className="card h-full p-5">
                <h3 className="font-display text-[15px] font-bold text-dark-text">{opp.title}</h3>
                <p className="mt-2 text-sm text-muted-text text-pretty">{opp.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-navy-500 text-ivory">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                Honest Expectations
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white text-balance">
                No false promises. Real preparation, real connections, real follow-up.
              </h2>
              <ul className="mt-6 space-y-3 text-ivory/85">
                {[
                  'We do not promise financing, guaranteed business success or jobs.',
                  'Applications and referrals reflect actual programme arrangements.',
                  'Mentor-supported, not classroom-only.',
                  'Followed up to track real business outcomes.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm">
                    <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <img
              src="https://images.pexels.com/photos/17749483/pexels-photo-17749483.jpeg?auto=compress&cs=tinysrgb&h=800&w=700"
              alt="Young livestock entrepreneurs tending cattle in Kenya"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
              loading="lazy"
            />
          </Reveal>
        </div>
      </Section>

      <Section className="bg-ivory">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                Apply Now
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                Apply for the Youth Livestock Enterprise Launchpad.
              </h2>
              <p className="mt-4 text-muted-text text-pretty">
                Applications are reviewed against actual programme capacity. Completing the form does
                not guarantee a place — but it is the first step.
              </p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <DynamicForm slug="youth-application" />
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="Mentor a young entrepreneur."
        description="Experienced livestock-sector professionals can support the next generation."
        primary={{ label: 'Register your interest', to: '/get-involved' }}
        secondary={{ label: 'Partner with the launchpad', to: '/partner' }}
        variant="navy"
      />
    </>
  );
}
