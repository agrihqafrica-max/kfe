import { ArrowRight } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, CTASection } from '@/components/Section';
import { useLivestockSystems } from '@/lib/useDatabaseData';
import { getIcon } from '@/lib/iconRegistry';

export function LivestockSystemsIndexPage() {
  const { livestockSystems } = useLivestockSystems();

  return (
    <>
      <PageHero
        eyebrow="Livestock Systems"
        title="Five systems. Species-specific needs."
        description="Each livestock system has its own genetics, feeding, health and market requirements. We do not treat them as identical — we adapt each programme to the species."
        image="https://images.pexels.com/photos/15835799/pexels-photo-15835799.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <Section className="bg-ivory">
        <div className="grid gap-6 md:grid-cols-2">
          {livestockSystems.map((system, i) => {
            const Icon = getIcon(system.iconKey);
            return (
              <Reveal key={system.slug} delay={i * 80}>
                <button
                  onClick={() => navigate(`/livestock-systems/${system.slug}`)}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl text-left"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img
                      src={system.image}
                      alt={system.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/30 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-300/90 text-forest-700">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="font-display text-xl font-bold text-white">{system.name}</h3>
                    </div>
                    <p className="mt-3 max-w-md text-sm text-ivory/85 text-pretty">{system.tagline}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300">
                      Explore system <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <CTASection
        title="Want species-specific support for your farm?"
        description="Register your farm and tell us which livestock system you work with."
        primary={{ label: 'Register your farm', to: '/get-involved' }}
        secondary={{ label: 'See the programmes', to: '/programmes' }}
      />
    </>
  );
}
