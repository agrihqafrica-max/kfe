import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { PageHero, Section, Reveal } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { useSiteProfile } from '@/lib/siteProfile';

export function ContactPage() {
  const profile = useSiteProfile();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with the programme."
        description="Have a question, want to learn more, or ready to take part? Send us a message and we will respond using the details you provide."
        image="https://images.pexels.com/photos/16678079/pexels-photo-16678079.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      <Section className="bg-ivory">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-dark-text text-balance">
                Contact information
              </h2>
              <p className="mt-4 text-muted-text text-pretty">
                We welcome farmers, young entrepreneurs, cooperatives, businesses, county
                governments and development partners.
              </p>

              <div className="mt-8 space-y-5">
                <ContactItem icon={MapPin} label="Location" value={profile.location} />
                <ContactItem icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
                <ContactItem icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
                <ContactItem icon={Clock} label="Programme office hours" value="Monday – Friday, 9:00 AM – 5:00 PM EAT" />
              </div>

              <div className="mt-8 rounded-xl border border-forest-100 bg-forest-50/50 p-5">
                <h3 className="font-display text-sm font-bold text-dark-text">Privacy statement</h3>
                <p className="mt-2 text-sm text-muted-text text-pretty">
                  We collect only the information needed to respond to your enquiry and follow up on
                  programme activities. We will not share personal or farm-level data publicly without
                  your separate consent. We do not sell your information to third parties.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <DynamicForm slug="general-contact" />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-600 text-gold-300">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-text">{label}</p>
        {href ? (
          <a href={href} className="mt-0.5 block text-sm font-semibold text-dark-text hover:text-forest-700">
            {value}
          </a>
        ) : (
          <p className="mt-0.5 text-sm font-semibold text-dark-text">{value}</p>
        )}
      </div>
    </div>
  );
}
