import { Mail, Phone, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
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
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left — contact info card */}
          <Reveal>
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm">
              <div className="relative bg-gradient-to-br from-forest-700 to-forest-800 p-7 text-ivory">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gold-300/10 blur-2xl" />
                <div className="relative">
                  <p className="eyebrow-gold">
                    <span className="h-px w-6 bg-current opacity-40" />
                    Reach Us
                  </p>
                  <h2 className="mt-4 font-display text-2xl font-extrabold text-white text-balance">
                    Let's talk about livestock progress.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70 text-pretty">
                    We welcome farmers, young entrepreneurs, cooperatives, businesses, county
                    governments and development partners.
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="space-y-5">
                  <ContactItem icon={MapPin} label="Location" value={profile.location} />
                  <ContactItem icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
                  <ContactItem icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
                  <ContactItem icon={Clock} label="Office hours" value="Monday – Friday, 9:00 AM – 5:00 PM EAT" />
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-forest-100 bg-forest-50/50 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-600 text-gold-300">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-dark-text">Prefer WhatsApp?</p>
                    <a href={profile.whatsapp_url} target="_blank" rel="noreferrer" className="text-xs font-medium text-forest-600 hover:text-forest-700">
                      Chat with us directly
                    </a>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <div className="rounded-xl border border-gold-200 bg-gold-50/60 p-4">
                    <h3 className="font-display text-sm font-bold text-dark-text">Privacy statement</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-text text-pretty">
                      We collect only the information needed to respond to your enquiry and follow up on
                      programme activities. We will not share personal or farm-level data publicly without
                      your separate consent. We do not sell your information to third parties.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right — form */}
          <Reveal delay={120}>
            <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <Send className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-extrabold text-dark-text">Send us a message</h2>
                  <p className="mt-0.5 text-sm text-muted-text">We'll get back to you using the details you provide.</p>
                </div>
              </div>
              <DynamicForm slug="general-contact" />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

function ContactItem({ icon: Icon, label, value, href }: { icon: typeof Mail; label: string; value: string; href?: string }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-600 text-gold-300 transition-transform hover:scale-105">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-text">{label}</p>
        {href ? (
          <a href={href} className="mt-0.5 block text-sm font-semibold text-dark-text transition-colors hover:text-forest-700">
            {value}
          </a>
        ) : (
          <p className="mt-0.5 text-sm font-semibold text-dark-text">{value}</p>
        )}
      </div>
    </div>
  );
}
