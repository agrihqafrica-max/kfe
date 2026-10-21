import { ArrowRight, Rocket, Lightbulb, Users, Banknote } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { YOUTH_OPPORTUNITIES } from '@/data/partners';

export function YouthEnterprisePage() {
  const journey = [
    { icon: Lightbulb, title: 'Discover a market need', desc: 'Identify a real demand in the local livestock sector that a business could meet.' },
    { icon: Rocket, title: 'Develop a business concept', desc: 'Shape the idea into a practical, costed business proposal with a clear customer.' },
    { icon: Users, title: 'Validate customers and costs', desc: 'Test assumptions about demand, pricing, inputs and operating costs.' },
    { icon: Banknote, title: 'Connect and explore financing', desc: 'Link with mentors, service providers and eligible financing pathways — where they genuinely exist.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Youth Livestock Enterprise Launchpad"
        title="The Next Generation of Livestock Businesses Starts Here."
        description="A practical enterprise programme that identifies livestock-sector opportunities and prepares young people to build viable businesses, provide services and create employment."
        image="https://images.pexels.com/photos/17749451/pexels-photo-17749451.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate('/get-involved')} className="btn-gold">Apply for the Youth Programme</button>
          <button onClick={() => navigate('/partner')} className="btn-outline-light">Become a Mentor</button>
        </div>
      </PageHero>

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
          {YOUTH_OPPORTUNITIES.map((opp, i) => (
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
              src="https://images.pexels.com/photos/17749451/pexels-photo-17749451.jpeg?auto=compress&cs=tinysrgb&h=800&w=700"
              alt="Young person working in a green field"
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
        primary={{ label: 'Become a Mentor', to: '/partner' }}
        secondary={{ label: 'Support an Entrepreneur', to: '/partner' }}
        variant="navy"
      />
    </>
  );
}
