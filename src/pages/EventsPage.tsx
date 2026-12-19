import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Film,
  Handshake,
  MapPin,
  Pause,
  Play,
  Sprout,
  TrendingUp,
  Users,
  Wheat,
} from 'lucide-react';
import { Link, navigate } from '@/components/Router';
import { CTASection, Reveal, Section } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import type { CountyEvent } from '@/data/programmes';
import { useCountyEvents } from '@/lib/useDatabaseData';

const EVENT_IMAGES = {
  livestock: '/images/livestock-in-practice.webp',
  farmers: 'https://images.pexels.com/photos/15835801/pexels-photo-15835801.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
  dairy: 'https://images.pexels.com/photos/15835848/pexels-photo-15835848.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
};

const AGENDA = [
  { time: '9:00 AM', title: 'Arrival, registration and farm needs', desc: 'Check in, meet other participants and identify the practical questions you want answered.' },
  { time: '10:00 AM', title: 'Opening and county perspective', desc: 'Set the day in the context of local farmers, livestock systems and market opportunities.' },
  { time: '11:00 AM', title: 'Knowledge and demonstration sessions', desc: 'Explore livestock health, feeding, breeding, dairy value addition, technology and enterprise skills.' },
  { time: '1:00 PM', title: 'Networking and value-chain connections', desc: 'Meet cooperatives, buyers, processors, service providers, young entrepreneurs and partners.' },
  { time: '2:00 PM', title: 'Practical matching and commitments', desc: 'Turn conversations into clear next steps, referrals and potential working relationships.' },
  { time: '3:30 PM', title: 'Follow-up briefing', desc: 'Understand what will be recorded after the event and how progress will be checked.' },
];

const EVENT_STORIES = [
  {
    title: 'Livestock in practice',
    description: 'A grounded setting for farmers to compare relevant livestock solutions, ask better questions and learn from practical demonstrations.',
    image: EVENT_IMAGES.livestock,
    icon: Wheat,
  },
  {
    title: 'Farmers at the centre',
    description: 'Organised farmers and cooperatives bring the real production, market and service needs that shape the programme.',
    image: EVENT_IMAGES.farmers,
    icon: Users,
  },
  {
    title: 'From milk to enterprise',
    description: 'The dairy value chain creates space for processing, youth enterprise, technology, skills and stronger market connections.',
    image: EVENT_IMAGES.dairy,
    icon: TrendingUp,
  },
];

const MOTION_SCENES = [
  { label: 'The gathering', title: 'A county platform for practical connection', description: 'Farmers, cooperatives, young entrepreneurs and livestock businesses meet around real needs.', image: EVENT_IMAGES.farmers },
  { label: 'The learning', title: 'Knowledge you can take back to the farm', description: 'Demonstrations make new ideas easier to understand, compare and apply.', image: EVENT_IMAGES.livestock },
  { label: 'The opportunity', title: 'Value addition creates stronger livelihoods', description: 'Dairy, processing, equipment, technology and markets come into one conversation.', image: EVENT_IMAGES.dairy },
  { label: 'The follow-through', title: 'Success is what happens after the show', description: 'The 180-day cycle records next steps, barriers, adoption and evidence of progress.', image: EVENT_IMAGES.farmers },
];

export function EventsPage() {
  const { events, loading } = useCountyEvents();

  const visibleEvents = useMemo(() => events.filter((e) => e.published !== false), [events]);
  const chronological = useMemo(
    () => [...visibleEvents].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [visibleEvents],
  );
  const upcomingEvents = chronological.filter((e) => e.status !== 'Completed');
  const pastEvents = [...chronological].reverse().filter((e) => e.status === 'Completed');
  const nextEvent = upcomingEvents[0];
  const latestPast = pastEvents[0];

  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const sceneIndex = Math.min(MOTION_SCENES.length - 1, Math.floor(elapsed / 15));
  const scene = MOTION_SCENES[sceneIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((current) => (current >= 59.9 ? 0 : current + 0.1));
    }, 100);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <>
      {/* ── Two-panel landing: information left, event poster right ── */}
      <section className="bg-forest-900 text-ivory">
        <div className="container-content grid gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16 lg:py-16">
          <Reveal>
            <div>
              <p className="eyebrow-gold">
                <span className="h-px w-6 bg-current opacity-40" />
                Events &amp; County Programmes
              </p>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem] text-balance">
                A one-day exhibition designed for 180 days of progress.
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-ivory/80 text-pretty">
                The Kenyan Farmers &amp; Exhibition programme brings the practical energy of Kenya's
                agricultural exhibitions into a structured county format: livestock demonstrations,
                farmer knowledge, youth enterprise, value-chain connections and measured follow-up.
              </p>

              {nextEvent ? (
                <>
                  <div className="mt-7 grid gap-3 sm:grid-cols-3">
                    <EventFact icon={Calendar} label="Date" value={nextEvent.date.replace('Friday, ', '')} />
                    <EventFact icon={Clock} label="Time" value={nextEvent.time} />
                    <EventFact icon={MapPin} label="County" value={nextEvent.county} />
                  </div>
                  <button onClick={() => navigate('/get-involved')} className="btn-gold mt-7">
                    Register your interest <ArrowRight className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <p className="mt-7 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-ivory/80">
                  No upcoming events are scheduled yet. Browse our past events below to see what the
                  programme has delivered.
                </p>
              )}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="mx-auto w-full max-w-[440px] overflow-hidden rounded-[1.75rem] bg-white shadow-2xl shadow-black/40">
              <div className="bg-forest-50">
                <img
                  src={(nextEvent ?? latestPast)?.poster_url || '/images/exhibitions.webp'}
                  alt={`${(nextEvent ?? latestPast)?.title ?? 'KFE'} poster`}
                  className="block max-h-[560px] w-full object-contain"
                  loading="lazy"
                />
              </div>

              <div className="border-t border-forest-100 p-6">
                {nextEvent ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-800">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                    Upcoming Event
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Completed
                  </span>
                )}
                <h2 className="mt-3 font-display text-xl font-extrabold leading-snug text-dark-text text-balance">
                  {(nextEvent ?? latestPast)?.title ?? 'Kenyan Farmers & Exhibition'}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-text">{(nextEvent ?? latestPast)?.theme}</p>

                {nextEvent ? (
                  <button
                    onClick={() => navigate('/get-involved')}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-forest-600"
                  >
                    Register for this event <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  latestPast && (
                    <Link
                      to={`/events/${latestPast.slug}`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-forest-600"
                    >
                      See what happened <ArrowRight className="h-4 w-4" />
                    </Link>
                  )
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {pastEvents.length > 0 && (
        <Section className="bg-forest-50">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center"><span className="h-px w-6 bg-current opacity-40" /> Past events</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">Where we have been.</h2>
            <p className="mt-4 text-muted-text text-pretty">Explore completed editions: what happened, who took part and what followed.</p>
          </div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pastEvents.map((event, index) => (
              <Reveal key={event.id} delay={index * 80}>
                <Link
                  to={`/events/${event.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-forest-50">
                    <img
                      src={event.poster_url || '/images/exhibitions.webp'}
                      alt={`${event.title} poster`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-forest-900/85 px-2.5 py-1 text-xs font-bold text-white">
                      <CheckCircle2 className="h-3 w-3" /> Completed
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-extrabold leading-snug text-dark-text">{event.title}</h3>
                    <p className="mt-1 text-sm text-muted-text">{event.date} · {event.county}</p>
                    {event.summary && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-text">{event.summary}</p>}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-bold text-forest-700">
                      View event recap <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section className="bg-ivory">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-6 bg-current opacity-40" /> The event day</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">Designed around how Kenyan farmers actually make decisions.</h2>
          <p className="mt-4 text-muted-text text-pretty">The programme moves from needs, to knowledge, to connection, to a follow-up commitment. It is not a walk past unrelated stalls.</p>
        </div>
        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {AGENDA.map((item, index) => (
            <Reveal key={item.time} delay={index * 60}>
              <div className="grid gap-4 rounded-2xl border border-forest-100/80 bg-white p-5 shadow-sm sm:grid-cols-[110px_1fr_auto] sm:items-center sm:p-6">
                <span className="font-display text-lg font-extrabold text-forest-700">{item.time}</span>
                <div>
                  <h3 className="font-display text-base font-bold text-dark-text">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-text">{item.desc}</p>
                </div>
                <ChevronRight className="hidden h-5 w-5 text-gold-500 sm:block" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-6 bg-current opacity-40" /> The atmosphere we are building</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">A serious agricultural event should feel useful from the first conversation.</h2>
          <p className="mt-4 text-muted-text text-pretty">These reference visuals show the kind of farmer-centred atmosphere, livestock learning and value-chain energy the county editions are designed to create.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {EVENT_STORIES.map((story, index) => {
            const Icon = story.icon;
            return <Reveal key={story.title} delay={index * 100}><article className="group overflow-hidden rounded-2xl border border-forest-100 bg-ivory"><div className="relative aspect-[4/3] overflow-hidden"><img src={story.image} alt={story.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 to-transparent" /><Icon className="absolute bottom-4 left-4 h-6 w-6 text-gold-300" /></div><div className="p-5"><h3 className="font-display text-lg font-bold text-dark-text">{story.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-text">{story.description}</p></div></article></Reveal>;
          })}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <Reveal>
            <div>
              <p className="eyebrow"><span className="h-px w-6 bg-current opacity-40" /> Event film · 01:00</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">A motion poster for the work beyond the show.</h2>
              <p className="mt-4 text-muted-text text-pretty">This one-minute preview turns the exhibition message into a simple story: gather, learn, connect and track what changes.</p>
              <div className="mt-6 flex items-center gap-3 text-sm font-semibold text-forest-700"><Film className="h-5 w-5 text-gold-500" /> Built from the exhibition story and programme themes</div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="overflow-hidden rounded-[2rem] bg-forest-950 shadow-2xl">
              <div className="relative aspect-video overflow-hidden">
                {MOTION_SCENES.map((motionScene, index) => (
                  <img key={motionScene.title} src={motionScene.image} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${index === sceneIndex ? 'opacity-100' : 'opacity-0'}`} />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
                <div className="absolute inset-x-6 bottom-5 sm:inset-x-8 sm:bottom-7">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-300">{scene.label}</p>
                  <h3 className="mt-2 max-w-lg font-display text-2xl font-extrabold text-white sm:text-3xl">{scene.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-ivory/80">{scene.description}</p>
                </div>
              </div>
              <div className="p-5 sm:p-7">
                <div className="h-1.5 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-gold-300 transition-[width] duration-100" style={{ width: `${(elapsed / 60) * 100}%` }} /></div>
                <div className="mt-4 flex items-center justify-between text-xs font-semibold text-ivory/65"><span>0:{Math.floor(elapsed).toString().padStart(2, '0')} / 1:00</span><button onClick={() => setIsPlaying((playing) => !playing)} className="inline-flex items-center gap-2 rounded-full bg-gold-300 px-4 py-2 text-forest-900 transition-transform hover:scale-105">{isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{isPlaying ? 'Pause preview' : 'Play preview'}</button></div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-navy-500 text-ivory">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow-gold"><span className="h-px w-6 bg-current opacity-40" /> What success will look like</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl text-balance">People should be able to see progress, not just attendance.</h2>
          <p className="mt-4 text-ivory/75 text-pretty">These are the outcomes the programme is designed to track honestly from its first edition.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ImpactCard icon={Users} title="Better connections" text="Relevant introductions between farmers, providers, buyers and partners." />
          <ImpactCard icon={Sprout} title="Adoption started" text="Practical changes in feeding, breeding, health, technology or management." />
          <ImpactCard icon={Handshake} title="Enterprise pathways" text="Youth and livestock businesses moving from ideas to clear next steps." />
          <ImpactCard icon={TrendingUp} title="Evidence over time" text="30, 90 and 180-day checks that show what progressed and what stalled." />
        </div>
      </Section>

      <Section className="bg-ivory">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center"><span className="h-px w-6 bg-current opacity-40" /> County timeline</p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">One programme, in chronological order.</h2>
          <p className="mt-4 text-muted-text text-pretty">Every edition starts with a date and a county context. Venue details remain clearly marked until confirmed.</p>
        </div>
        <div className="relative mx-auto mt-12 max-w-5xl">
          <div className="absolute bottom-8 left-5 top-8 w-px bg-forest-200 sm:left-1/2" />
          <div className="space-y-8">
            {loading && <p className="text-center text-sm text-muted-text">Loading events…</p>}
            {!loading && chronological.length === 0 && (
              <p className="text-center text-sm text-muted-text">No events have been published yet.</p>
            )}
            {chronological.map((event, index) => (
              <TimelineEvent key={event.id} event={event} index={index} />
            ))}
          </div>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div>
              <p className="eyebrow"><span className="h-px w-6 bg-current opacity-40" /> Join the next edition</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text text-balance">Bring a need, a solution or a partnership.</h2>
              <p className="mt-4 text-muted-text text-pretty">Register your interest as a farmer, exhibitor, young entrepreneur, buyer, expert or partner. The right place to start is with the real problem or opportunity you want to move forward.</p>
            </div>
          </Reveal>
          <Reveal delay={120}><DynamicForm slug="general-contact" /></Reveal>
        </div>
      </Section>

      <CTASection title="Be part of the county ecosystem." description="Register to participate, exhibit a solution or help build the follow-up that turns a strong event into lasting progress." primary={{ label: 'Register your interest', to: '/get-involved' }} secondary={{ label: 'Partner with us', to: '/partner' }} />
    </>
  );
}

function EventFact({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return <div className="rounded-xl border border-white/10 bg-white/5 p-3"><Icon className="h-4 w-4 text-gold-300" /><p className="mt-2 text-xs font-bold uppercase tracking-wider text-ivory/75">{label}</p><p className="mt-1 text-sm font-semibold text-white">{value}</p></div>;
}

function ImpactCard({ icon: Icon, title, text }: { icon: typeof Users; title: string; text: string }) {
  return <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><Icon className="h-5 w-5 text-gold-300" /><h3 className="mt-4 font-display text-base font-bold text-white">{title}</h3><p className="mt-2 text-base leading-relaxed text-ivory/80">{text}</p></div>;
}

function TimelineEvent({ event, index }: { event: CountyEvent; index: number }) {
  const isLeft = index % 2 === 0;
  const isPast = event.status === 'Completed';
  return (
    <Reveal delay={index * 100}>
      <div className={`relative flex items-start gap-5 sm:grid sm:grid-cols-2 sm:gap-12 ${isLeft ? '' : 'sm:text-right'}`}>
        <div className={isLeft ? 'sm:pr-12' : 'sm:order-2 sm:pl-12'}>
          <div className="rounded-2xl border border-forest-100 bg-white p-5 shadow-sm sm:p-6">
            <div className={`flex flex-wrap items-center gap-3 ${isLeft ? '' : 'sm:justify-end'}`}>
              <span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">{event.county}</span>
              <span className={`text-sm font-semibold ${isPast ? 'text-forest-600' : 'text-gold-700'}`}>{event.status}</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-extrabold text-dark-text">{event.title}</h3>
            <p className="mt-2 text-sm text-muted-text">{event.date} · {event.venue}</p>
            {event.summary && <p className="mt-3 text-sm leading-relaxed text-muted-text">{event.summary}</p>}
            {isPast ? (
              <Link
                to={`/events/${event.slug}`}
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-forest-700 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-forest-600"
              >
                View event recap <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-forest-600 sm:justify-start">
                <Check className="h-3.5 w-3.5" /> 180-day follow-up cycle
              </p>
            )}
          </div>
        </div>
        <div className={`absolute left-2.5 top-6 z-10 h-5 w-5 rounded-full border-4 border-ivory sm:left-auto sm:right-[-10px] ${isPast ? 'bg-forest-600' : 'bg-gold-300'} ${isLeft ? '' : 'sm:left-[-10px] sm:right-auto'}`} />
      </div>
    </Reveal>
  );
}
