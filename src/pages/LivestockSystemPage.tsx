import { ArrowLeft, ArrowRight } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, SectionHeading, CTASection } from '@/components/Section';
import { useLivestockSystem } from '@/lib/useDatabaseData';
import { getIcon } from '@/lib/iconRegistry';

interface LivestockSystemPageProps {
  slug: string;
}

export function LivestockSystemPage({ slug }: LivestockSystemPageProps) {
  const { system, loading } = useLivestockSystem(slug);

  if (loading) {
    return (
      <Section className="bg-ivory">
        <div className="mx-auto max-w-md text-center">
          <p className="text-muted-text">Loading…</p>
        </div>
      </Section>
    );
  }

  if (!system) {
    return (
      <Section className="bg-ivory">
        <div className="mx-auto max-w-md text-center">
          <h1 className="font-display text-2xl font-bold text-dark-text">Livestock system not found</h1>
          <p className="mt-3 text-muted-text">The system you are looking for does not exist.</p>
          <button onClick={() => navigate('/livestock-systems')} className="btn-primary mt-6">
            <ArrowLeft className="h-4 w-4" /> Back to all systems
          </button>
        </div>
      </Section>
    );
  }

  const Icon = getIcon(system.iconKey);

  const sections = [
    { key: 'breeding', label: 'Genetics & Breeding' },
    { key: 'feeding', label: 'Feeding & Nutrition' },
    { key: 'health', label: 'Animal Health' },
    { key: 'technology', label: 'Technology' },
    { key: 'business', label: 'Business & Economics' },
    { key: 'markets', label: 'Markets' },
  ] as const;

  return (
    <>
      <PageHero
        eyebrow="Livestock System"
        title={system.name}
        description={system.tagline}
        image={system.image}
      >
        <button onClick={() => navigate('/get-involved')} className="btn-gold">
          Register your {system.shortName.toLowerCase()} farm
          <ArrowRight className="h-4 w-4" />
        </button>
      </PageHero>

      {/* Overview */}
      <Section className="bg-ivory">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                Overview
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                {system.shortName} in Kenya.
              </h2>
              <p className="mt-4 text-muted-text text-pretty">{system.overview}</p>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card p-6">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-600 text-gold-300">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-base font-bold text-dark-text">Key challenges</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {system.challenges.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-dark-text/85">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Technical sections */}
      <Section className="bg-white">
        <SectionHeading
          eyebrow="Technical Detail"
          title={`What matters for ${system.shortName}.`}
          description="Accurate, species-specific content — not a generic checklist applied to every animal."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {sections.map((sec, i) => (
            <Reveal key={sec.key} delay={i * 60}>
              <div className="card h-full p-6">
                <h3 className="font-display text-base font-bold text-dark-text">{sec.label}</h3>
                <p className="mt-3 text-sm text-muted-text text-pretty">{system[sec.key] as string}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Programmes */}
      <Section className="bg-forest-50/60">
        <SectionHeading
          eyebrow="Programme Activities"
          title={`How the programmes apply to ${system.shortName}.`}
          description="These programme activities are most relevant to this livestock system."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          {system.programmes.map((p) => (
            <span key={p} className="rounded-full border border-forest-200 bg-white px-4 py-2 text-sm font-semibold text-forest-700">
              {p}
            </span>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button onClick={() => navigate('/programmes')} className="btn-primary">
            Explore the programmes
            <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={() => navigate('/get-involved')} className="btn-outline">
            Register your farm
          </button>
        </div>
      </Section>

      <CTASection
        title="Get species-specific support."
        description="Register your farm and tell us about your livestock. We will connect you to the right programme activities."
        primary={{ label: 'Register your farm', to: '/get-involved' }}
        secondary={{ label: 'All livestock systems', to: '/livestock-systems' }}
      />
    </>
  );
}
