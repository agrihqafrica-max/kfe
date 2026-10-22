import { Eye, Goal, HeartHandshake } from 'lucide-react';
import { PageHero, Reveal, Section } from '@/components/Section';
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
      <Section className="bg-ivory">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="rounded-3xl border border-forest-100 bg-white p-7 shadow-sm sm:p-10">
              <p className="eyebrow"><span className="h-px w-6 bg-current opacity-40" /> Who we are</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl">A practical platform for Kenya’s agricultural future.</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-text text-pretty">{profile.about}</p>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Reveal delay={100}>
              <ProfileCard icon={Eye} title="Our vision" text={profile.vision} />
            </Reveal>
            <Reveal delay={180}>
              <ProfileCard icon={Goal} title="Our mission" text={profile.mission} />
            </Reveal>
          </div>
          <Reveal delay={240}>
            <div className="mt-6 rounded-2xl border border-gold-200 bg-gold-50 p-6">
              <HeartHandshake className="h-6 w-6 text-gold-700" />
              <h3 className="mt-4 font-display text-lg font-bold text-dark-text">Empowering the nation’s farmer</h3>
              <p className="mt-2 text-sm leading-relaxed text-dark-text/75">KFE brings farmers, solution providers, buyers, institutions and young entrepreneurs into one connected ecosystem, then keeps the conversation moving beyond the exhibition day.</p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ProfileCard({ icon: Icon, title, text }: { icon: typeof Eye; title: string; text: string }) {
  return <div className="h-full rounded-2xl border border-forest-100 bg-white p-6 shadow-sm"><Icon className="h-6 w-6 text-forest-600" /><h3 className="mt-4 font-display text-xl font-bold text-dark-text">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-text">{text}</p></div>;
}
