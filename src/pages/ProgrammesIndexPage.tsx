import { ArrowRight } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { useProgrammes } from '@/lib/useDatabaseData';
import { getIcon } from '@/lib/iconRegistry';

export function ProgrammesIndexPage() {
  const { programmes } = useProgrammes();

  return (
    <>
      <PageHero
        eyebrow="The Five Programmes"
        title="Five connected programmes. One operating system for results."
        description="The heart of Kenyan Farmers & Exhibition. Five connected programmes that diagnose, develop, demonstrate, connect and verify — so July and December editions lead into measurable livestock-sector progress."
        image="https://images.pexels.com/photos/15835848/pexels-photo-15835848.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate('/get-involved')} className="btn-gold">Get Involved</button>
          <button onClick={() => navigate('/results')} className="btn-outline-light">See How We Measure Impact</button>
        </div>
      </PageHero>

      <Section className="bg-white">
        <SectionHeading
          eyebrow="Explore Each Programme"
          title="Five programmes, each with its own purpose."
        />

        <div className="mt-12 grid gap-6">
          {programmes.map((p, i) => {
            const Icon = getIcon(p.iconKey);
            return (
              <Reveal key={p.slug} delay={i * 60}>
                <button
                  onClick={() => navigate(`/programmes/${p.slug}`)}
                  className="group grid w-full overflow-hidden rounded-2xl border border-forest-100/70 bg-ivory text-left transition-all hover:border-forest-200 hover:shadow-lg lg:grid-cols-[auto_1fr_auto]"
                >
                  <div className="flex items-center gap-4 p-6 lg:w-64 lg:flex-col lg:items-start lg:gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-forest-600 text-gold-300">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gold-500">Programme {p.number}</p>
                      <p className="font-display text-base font-bold text-dark-text">{p.shortName}</p>
                    </div>
                  </div>

                  <div className="border-t border-forest-100/70 p-6 lg:border-l lg:border-t-0">
                    <h3 className="font-display text-lg font-extrabold text-dark-text text-balance">{p.headline}</h3>
                    <p className="mt-2 text-sm text-muted-text text-pretty">{p.tagline}</p>
                  </div>

                  <div className="flex items-center justify-end gap-2 border-t border-forest-100/70 p-6 lg:border-l lg:border-t-0">
                    <span className="text-sm font-semibold text-forest-700">Explore</span>
                    <ArrowRight className="h-4 w-4 text-forest-700 transition-transform group-hover:translate-x-1" />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <CTASection
        title="Ready to take part?"
        description="Register your farm, apply as a young entrepreneur, or partner with the programme."
        primary={{ label: 'Get Involved', to: '/get-involved' }}
        secondary={{ label: 'Contact Us', to: '/contact' }}
      />
    </>
  );
}
