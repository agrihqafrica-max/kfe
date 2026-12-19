import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Facebook,
  Link2,
  MapPin,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link, navigate } from '@/components/Router';
import { CTASection, Reveal, Section } from '@/components/Section';
import type { CountyEvent } from '@/data/programmes';
import { useEvent, useEventGallery, type GalleryImageRow } from '@/lib/useDatabaseData';

function youtubeEmbed(url: string | null): string | null {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/live\/)([\w-]{11})/,
    /youtube\.com\/shorts\/([\w-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return `https://www.youtube.com/embed/${match[1]}`;
  }
  return null;
}

function youtubeThumbnail(url: string | null): string | null {
  const embed = youtubeEmbed(url);
  return embed ? `https://i.ytimg.com/vi/${embed.split('/').pop()}/hqdefault.jpg` : null;
}

export function EventDetailPage({ slug }: { slug: string }) {
  const { event, loading } = useEvent(slug);
  const { images } = useEventGallery(event?.id ?? '');
  const [lightbox, setLightbox] = useState<GalleryImageRow | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [shareMessage, setShareMessage] = useState<string | null>(null);

  const embedUrl = useMemo(() => youtubeEmbed(event?.video_url ?? null), [event?.video_url]);
  const thumbUrl = useMemo(() => youtubeThumbnail(event?.video_url ?? null), [event?.video_url]);

  const shareTo = (network: 'facebook' | 'whatsapp' | 'x' | 'linkedin') => {
    if (!event) return;
    const pageUrl = window.location.href;
    const text = encodeURIComponent(`${event.title} — Kenyan Farmers & Exhibition`);
    const targets = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`,
      whatsapp: `https://wa.me/?text=${text}%20${encodeURIComponent(pageUrl)}`,
      x: `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(pageUrl)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`,
    };
    window.open(targets[network], '_blank', 'noopener,noreferrer,width=620,height=560');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareMessage('Link copied');
      window.setTimeout(() => setShareMessage(null), 2000);
    } catch {
      setShareMessage('Could not copy the link');
      window.setTimeout(() => setShareMessage(null), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-forest-900">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-gold-300" />
      </div>
    );
  }

  if (!event) {
    return (
      <section className="bg-forest-900 py-24 text-center text-ivory">
        <h1 className="font-display text-3xl font-extrabold text-white">Event not found</h1>
        <p className="mt-3 text-ivory/70">The event you are looking for does not exist or is no longer published.</p>
        <button onClick={() => navigate('/events')} className="btn-gold mx-auto mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to all events
        </button>
      </section>
    );
  }

  const isPast = event.status === 'Completed';

  return (
    <>
      {/* ── Hero ── */}
      <section className="bg-forest-900 text-ivory">
        <div className="container-content py-12 lg:py-16">
          <Reveal>
            <button onClick={() => navigate('/events')} className="inline-flex items-center gap-2 text-sm font-semibold text-ivory/70 transition-colors hover:text-gold-300">
              <ArrowLeft className="h-4 w-4" /> All events
            </button>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-forest-50/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-50 ring-1 ring-white/15">{event.county}</span>
              {isPast ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-300 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-900">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {event.status}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> {event.status}
                </span>
              )}
            </div>
            <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl text-balance">
              {event.title}
            </h1>
            {event.theme && <p className="mt-4 max-w-2xl text-lg text-ivory/80">{event.theme}</p>}

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <DetailFact icon={Calendar} label="Date" value={event.date} />
              <DetailFact icon={Clock} label="Time" value={event.time} />
              <DetailFact icon={MapPin} label="Venue" value={`${event.venue}, ${event.county}`} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Social sharing bar ── */}
      <div className="sticky top-[57px] z-30 border-b border-forest-100 bg-white/95 shadow-sm backdrop-blur">
        <div className="container-content flex items-center justify-between gap-4 py-2.5">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted-text">
            <Share2 className="h-4 w-4 text-gold-600" /> Share this event
          </span>
          <div className="flex items-center gap-1.5">
            <button onClick={() => shareTo('whatsapp')} aria-label="Share on WhatsApp" className="rounded-full p-2 text-forest-700 transition-colors hover:bg-forest-50 hover:text-forest-900"><Share2 className="h-4 w-4" /></button>
            <button onClick={() => shareTo('facebook')} aria-label="Share on Facebook" className="rounded-full p-2 text-forest-700 transition-colors hover:bg-forest-50 hover:text-forest-900"><Facebook className="h-4 w-4" /></button>
            <button onClick={() => shareTo('x')} aria-label="Share on X" className="rounded-full p-2 text-forest-700 transition-colors hover:bg-forest-50 hover:text-forest-900"><Share2 className="h-4 w-4" /></button>
            <button onClick={() => shareTo('linkedin')} aria-label="Share on LinkedIn" className="rounded-full p-2 text-forest-700 transition-colors hover:bg-forest-50 hover:text-forest-900"><Users className="h-4 w-4" /></button>
            <button onClick={copyLink} aria-label="Copy page link" className="rounded-full p-2 text-forest-700 transition-colors hover:bg-forest-50 hover:text-forest-900"><Link2 className="h-4 w-4" /></button>
            {shareMessage && <span className="ml-1 text-xs font-bold text-forest-700">{shareMessage}</span>}
          </div>
        </div>
      </div>

      {/* ── What happened / description ── */}
      {(event.summary || event.description) && (
        <Section className="bg-ivory">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <Reveal>
              <div>
                <p className="eyebrow"><span className="h-px w-6 bg-current opacity-40" /> {isPast ? 'What happened' : 'About this event'}</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text text-balance">
                  {isPast ? 'A look back at the day.' : 'What to expect.'}
                </h2>
                {event.summary && <p className="mt-5 text-lg leading-relaxed text-dark-text text-pretty">{event.summary}</p>}
                {event.description && (
                  <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-text text-pretty">
                    {event.description.split('\n').filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
                  </div>
                )}
              </div>
            </Reveal>

            {event.highlights.length > 0 && (
              <Reveal delay={120}>
                <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8">
                  <h3 className="inline-flex items-center gap-2 font-display text-lg font-extrabold text-dark-text">
                    <Sparkles className="h-5 w-5 text-gold-500" /> Highlights &amp; key activities
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {event.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-dark-text">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-600" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* ── Event video ── */}
      {embedUrl && (
        <Section className="bg-white">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center"><span className="h-px w-6 bg-current opacity-40" /> Event film</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">Watch the event.</h2>
          </div>
          <Reveal delay={100}>
            <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] bg-forest-950 shadow-2xl">
              <div className="relative aspect-video">
                {videoPlaying ? (
                  <iframe
                    src={`${embedUrl}?autoplay=1&rel=0`}
                    title={`${event.title} video`}
                    className="absolute inset-0 h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button onClick={() => setVideoPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label="Play event video">
                    <img src={thumbUrl ?? ''} alt={`${event.title} video preview`} className="h-full w-full object-cover" />
                    <span className="absolute inset-0 bg-forest-950/30 transition-colors group-hover:bg-forest-950/50" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-300 text-forest-900 shadow-xl transition-transform group-hover:scale-110">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7"><path d="M8 5.14v13.72L19 12 8 5.14z" /></svg>
                      </span>
                    </span>
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </Section>
      )}

      {/* ── Photo gallery ── */}
      {images.length > 0 && (
        <Section className={embedUrl ? 'bg-ivory' : 'bg-white'}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center"><span className="h-px w-6 bg-current opacity-40" /> Photo gallery</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-dark-text sm:text-4xl text-balance">Moments from the day.</h2>
            <p className="mt-4 text-muted-text text-pretty">{images.length} {images.length === 1 ? 'photograph' : 'photographs'} from {event.title}. Tap any photo to view it full size.</p>
          </div>
          <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
            {images.map((image, index) => (
              <Reveal key={image.id} delay={Math.min(index * 60, 300)}>
                <button
                  onClick={() => setLightbox(image)}
                  className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-forest-50 text-left shadow-sm transition-shadow hover:shadow-lg"
                >
                  <img
                    src={image.image_url}
                    alt={image.caption || `Photo from ${event.title}`}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {image.caption && (
                    <p className="px-3.5 py-2.5 text-xs font-medium leading-relaxed text-muted-text">{image.caption}</p>
                  )}
                </button>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {images.length === 0 && !embedUrl && event.description && (
        <Section className="bg-white">
          <div className="mx-auto max-w-2xl text-center">
            <img src={event.poster_url || '/images/exhibitions.webp'} alt={`${event.title} poster`} className="mx-auto w-full max-w-md rounded-2xl shadow-lg" />
          </div>
        </Section>
      )}

      {/* ── Lightbox ── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 p-4"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox.image_url}
            alt={lightbox.caption || ''}
            className="max-h-[80vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {lightbox.caption && (
            <p className="mt-4 max-w-2xl text-center text-sm text-white/85">{lightbox.caption}</p>
          )}
          <button onClick={() => setLightbox(null)} className="mt-6 rounded-full bg-white/10 px-5 py-2 text-sm font-bold text-white hover:bg-white/20">
            Close
          </button>
        </div>
      )}

      {/* ── Related / CTA ── */}
      <CTASection
        title={isPast ? 'Be part of the next edition.' : 'Register your interest.'}
        description={isPast
          ? 'The follow-up from this event continues. Register to take part in the next exhibition or partner with us.'
          : 'Register to participate, exhibit a solution or help build the follow-up that turns a strong event into lasting progress.'}
        primary={{ label: 'Register your interest', to: '/get-involved' }}
        secondary={{ label: 'Partner with us', to: '/partner' }}
      />
    </>
  );
}

function DetailFact({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
      <Icon className="h-4 w-4 text-gold-300" />
      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-ivory/75">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
