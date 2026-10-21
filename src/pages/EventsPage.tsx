import { Calendar, Clock, MapPin, Sparkles, ArrowRight, Check } from 'lucide-react';
import { navigate } from '@/components/Router';
import { PageHero, Section, Reveal, CTASection } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { COUNTY_EVENTS, EMBU_EVENT } from '@/data/programmes';

export function EventsPage() {
  const agenda = [
    { time: '9:00 AM', title: 'Arrival and registration', desc: 'Check in, collect your programme and explore exhibition stands.' },
    { time: '10:00 AM', title: 'Opening and keynote', desc: 'Welcome from county hosts and an overview of the five programmes.' },
    { time: '11:00 AM', title: 'Programme sessions', desc: 'Performance Passport, Youth Launchpad, Demonstration Lab, Opportunities Exchange.' },
    { time: '1:00 PM', title: 'Lunch and networking', desc: 'Meet service providers, buyers, cooperatives and other farmers.' },
    { time: '2:00 PM', title: 'Demonstrations and matching', desc: 'See solutions in action and connect with potential partners.' },
    { time: '3:30 PM', title: 'County results and next steps', desc: 'How follow-up works and what happens after the exhibition.' },
  ];

  return (
    <>
      <PageHero
        eyebrow="Events & County Programmes"
        title="Two Major Editions Every Year. Six Months of Follow-Up."
        description="June and December. Each edition starts a 180-day results and follow-up cycle. The physical exhibition is the starting point, not the end of the programme. Over the following six months, structured follow-up tracks progress, supports participating farmers and other programme participants, connects them to relevant opportunities, and measures outcomes for attendees and the wider communities reached through the programme."
        image="https://images.pexels.com/photos/28310859/pexels-photo-28310859.jpeg?auto=compress&cs=tinysrgb&h=900&w=1600"
      />

      {/* Featured event */}
      <Section className="bg-ivory">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                <Sparkles className="h-3.5 w-3.5" /> Featured · {EMBU_EVENT.county}
              </div>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">
                {EMBU_EVENT.title}
              </h2>
              <p className="mt-4 text-lg italic text-forest-600 text-pretty">
                “{EMBU_EVENT.theme}”
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <EventDetail icon={Calendar} label="Date" value={EMBU_EVENT.date} confirmed />
                <EventDetail icon={Clock} label="Time" value={EMBU_EVENT.time} confirmed />
                <EventDetail icon={MapPin} label="Venue" value={EMBU_EVENT.venue} confirmed />
                <EventDetail icon={Sparkles} label="Status" value="Confirmed details" confirmed />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-forest-100/70 bg-white p-6">
              <h3 className="font-display text-base font-bold text-dark-text">Programme for the day</h3>
              <div className="mt-4 space-y-4">
                {agenda.map((item) => (
                  <div key={item.time} className="flex gap-4">
                    <div className="w-20 shrink-0">
                      <p className="text-xs font-bold text-forest-700">{item.time}</p>
                    </div>
                    <div className="flex-1 border-l border-forest-100 pl-4">
                      <p className="font-display text-sm font-bold text-dark-text">{item.title}</p>
                      <p className="mt-0.5 text-xs text-muted-text">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Annual schedule */}
      <Section className="bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">
            <span className="h-px w-6 bg-current opacity-40" />
            County Exhibition Schedule
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">
            Three confirmed dates across the exhibition cycle.
          </h2>
          <p className="mt-4 text-muted-text text-pretty">
            Each county edition is followed by a structured 180-day results and follow-up cycle.
            Venue details marked as pending will be published when confirmed.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {COUNTY_EVENTS.map((event, index) => (
            <Reveal key={event.title} delay={index * 100}>
              <div className={`card h-full overflow-hidden p-6 ${index === 0 ? 'border-forest-300 shadow-md' : ''}`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">
                    {event.county}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${event.confirmed && index === 0 ? 'bg-gold-100 text-gold-700' : 'bg-gray-100 text-muted-text'}`}>
                    {event.status}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-extrabold text-dark-text text-balance">{event.title}</h3>
                <div className="mt-5 space-y-3">
                  <EventDetail icon={Calendar} label="Date" value={event.date} confirmed={event.confirmed} />
                  <EventDetail icon={Clock} label="Time" value={event.time} confirmed={event.confirmed} />
                  <EventDetail icon={MapPin} label="Where" value={event.venue} confirmed={event.confirmed && !event.venue.includes('to be announced')} />
                </div>
                <p className="mt-5 flex items-center gap-2 text-xs font-semibold text-forest-600">
                  <Check className="h-3.5 w-3.5" /> 180-day follow-up after the edition
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Registration form */}
      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="eyebrow">
                <span className="h-px w-6 bg-current opacity-40" />
                Register to attend
              </p>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-dark-text sm:text-3xl text-balance">
                Join the next county exhibition.
              </h2>
              <p className="mt-4 text-muted-text text-pretty">
                Register your interest in attending an upcoming county edition. We will contact you with
                event details and participation information.
              </p>

              <div className="mt-6 rounded-xl border border-forest-100 bg-forest-50/50 p-4">
                <h3 className="font-display text-sm font-bold text-dark-text">Want to exhibit?</h3>
                <p className="mt-1.5 text-sm text-muted-text">
                  If you would like to exhibit products or services, use the exhibitor registration form.
                </p>
                <button
                  onClick={() => navigate('/get-involved')}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-800"
                >
                  Go to exhibitor registration <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <DynamicForm slug="general-contact" />
          </Reveal>
        </div>
      </Section>

      <CTASection
        title="Want to exhibit at an upcoming county event?"
        description="Register as an exhibitor and showcase your products, services or demonstrations at Embu, Nakuru or Murang’a."
        primary={{ label: 'Exhibitor Registration', to: '/get-involved' }}
        secondary={{ label: 'Partner With Us', to: '/partner' }}
      />
    </>
  );
}

function EventDetail({ icon: Icon, label, value, confirmed }: { icon: typeof Calendar; label: string; value: string; confirmed?: boolean }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-forest-100/70 bg-white p-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-600">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-text">{label}</p>
        <p className="mt-0.5 text-sm font-semibold text-dark-text">{value}</p>
        {confirmed && (
          <p className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-forest-600">
            <Check className="h-3 w-3" /> Confirmed
          </p>
        )}
      </div>
    </div>
  );
}
