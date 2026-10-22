import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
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
import { navigate } from '@/components/Router';
import { CTASection, PageHero, Reveal, Section } from '@/components/Section';
import { DynamicForm } from '@/components/DynamicForm';
import { COUNTY_EVENTS, type CountyEvent } from '@/data/programmes';

const EVENT_IMAGES = {
  livestock: 'https://images.pexels.com/photos/28310859/pexels-photo-28310859.jpeg?auto=compress&cs=tinysrgb&h=900&w=1400',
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
  const chronologicalEvents = useMemo(
    () => [...COUNTY_EVENTS].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
    [],
  );
  const nextEvent = chronologicalEvents[0];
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
      <PageHero
        eyebrow="Events & County Programmes"
        title="A one-day exhibition designed for 180 days of progress."
        description="Haki Navigator brings the practical energy of Kenya’s agricultural exhibitions into a structured county programme: livestock demonstrations, farmer knowledge, youth enterprise, value-chain connections and measured follow-up."
        image={EVENT_IMAGES.livestock}
      />

      <Section className="bg-forest-900 text-ivory">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div>
              <p className="eyebrow-gold"><span className="h-px w-6 bg-current opacity-40" /> Next on the county calendar</p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl text-balance">{nextEvent.title}</h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/75">The next edition starts with a real county context and ends with clear next steps for farmers, exhibitors, buyers and partners.</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <EventFact icon={Calendar} label="Date" value={nextEvent.date.replace('Friday, ', '')} />
                <EventFact icon={Clock} label="Time" value={nextEvent.time} />
                <EventFact icon={MapPin} label="County" value={nextEvent.county} />
              </div>
              <button onClick={() => navigate('/get-involved')} className="btn-gold mt-8">
                Register your interest <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-[2rem] border border-gold-300/25 bg-forest-800 shadow-2xl">
              <img src="/images/exhibitions.png" alt="Kenyan farmers exhibition poster" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Featured county edition</p>
                  <p className="mt-1 font-display text-xl font-bold text-white">{nextEvent.county}</p>
                </div>
                <span className="rounded-full bg-gold-300 px-3 py-1 text-xs font-bold text-forest-900">Date announced</span>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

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
          <p className="mt-4 text-muted-text text-pretty">These reference visuals show the kind of farmer-centred atmosphere, livestock learning and value-chain energy the county editions are designed to create. They are not presented as past Haki event photos.</p>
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
              <p className="mt-4 text-muted-text text-pretty">This one-minute preview turns the exhibition message into a simple story: gather, learn, connect and track what changes. It is a vision of the programme, not a claim that previous Haki events have already happened.</p>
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
          <p className="mt-4 text-ivory/75 text-pretty">Haki Navigator has not completed a previous exhibition yet, so these are the outcomes the programme is designed to track honestly from its first edition.</p>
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
            {chronologicalEvents.map((event, index) => <TimelineEvent key={event.title} event={event} index={index} />)}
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
  return <div className="rounded-xl border border-white/10 bg-white/5 p-3"><Icon className="h-4 w-4 text-gold-300" /><p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-ivory/55">{label}</p><p className="mt-1 text-xs font-semibold text-white">{value}</p></div>;
}

function ImpactCard({ icon: Icon, title, text }: { icon: typeof Users; title: string; text: string }) {
  return <div className="rounded-2xl border border-white/10 bg-white/5 p-5"><Icon className="h-5 w-5 text-gold-300" /><h3 className="mt-4 font-display text-base font-bold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ivory/70">{text}</p></div>;
}

function TimelineEvent({ event, index }: { event: CountyEvent; index: number }) {
  const isLeft = index % 2 === 0;
  return <Reveal delay={index * 100}><div className={`relative flex items-start gap-5 sm:grid sm:grid-cols-2 sm:gap-12 ${isLeft ? '' : 'sm:text-right'}`}><div className={isLeft ? 'sm:pr-12' : 'sm:order-2 sm:pl-12'}><div className="rounded-2xl border border-forest-100 bg-white p-5 shadow-sm sm:p-6"><div className={`flex items-center gap-3 ${isLeft ? '' : 'sm:justify-end'}`}><span className="rounded-full bg-forest-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-700">{event.county}</span><span className="text-xs font-semibold text-gold-700">{event.status}</span></div><h3 className="mt-4 font-display text-xl font-extrabold text-dark-text">{event.title}</h3><p className="mt-2 text-sm text-muted-text">{event.date} · {event.venue}</p><p className="mt-4 flex items-center gap-2 text-xs font-semibold text-forest-600 sm:justify-start"><Check className="h-3.5 w-3.5" /> 180-day follow-up cycle</p></div></div><div className={`absolute left-2.5 top-6 z-10 h-5 w-5 rounded-full border-4 border-ivory bg-gold-300 sm:left-auto sm:right-[-10px] ${isLeft ? '' : 'sm:left-[-10px] sm:right-auto'}`} /></div></Reveal>;
}
