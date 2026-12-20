import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { Section } from '@/components/Section';
import { supabase } from '@/lib/supabase';

interface GalleryItem {
  id: string;
  event_id: string;
  image_url: string;
  caption: string | null;
  sort_order: number;
}
interface EventItem { id: string; title: string; slug: string; date: string; }

export function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!supabase) { setError(true); setLoading(false); return; }
    let active = true;
    Promise.all([
      supabase.from('event_gallery').select('id,event_id,image_url,caption,sort_order').order('sort_order', { ascending: true }),
      supabase.from('events').select('id,title,slug,date').eq('published', true).order('date', { ascending: false }),
    ]).then(([galleryResult, eventResult]) => {
      if (!active) return;
      if (galleryResult.error || eventResult.error) setError(true);
      else {
        setItems((galleryResult.data ?? []) as GalleryItem[]);
        setEvents((eventResult.data ?? []) as EventItem[]);
      }
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const eventName = (id: string) => events.find((event) => event.id === id)?.title ?? 'KFE Event';
  return <>
    <section className="bg-forest-900 text-ivory"><div className="container-content py-16 lg:py-20"><p className="eyebrow-gold">Events · Photos · Videos</p><h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold text-white sm:text-5xl">KFE Event Gallery</h1><p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/75">Explore photographs and moments from Kenya Farmers Exhibition events and activities.</p></div></section>
    <Section className="bg-ivory">
      {loading ? <p className="py-12 text-center text-muted-text">Loading event gallery…</p> : error ? <p className="py-12 text-center text-muted-text">The gallery is temporarily unavailable. Please try again later.</p> : items.length === 0 ? <div className="mx-auto max-w-2xl py-12 text-center"><h2 className="font-display text-2xl font-bold text-dark-text">Gallery coming soon</h2><p className="mt-3 text-muted-text">Event photographs will appear here once they have been published by the KFE team.</p></div> : <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">{items.map((item) => <button key={item.id} onClick={() => setSelected(item)} className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl bg-white text-left shadow-sm transition-shadow hover:shadow-lg"><img src={item.image_url} alt={item.caption || `Photo from ${eventName(item.event_id)}`} loading="lazy" className="w-full object-cover" /><div className="p-3"><p className="text-xs font-bold text-forest-700">{eventName(item.event_id)}</p>{item.caption && <p className="mt-1 text-sm text-muted-text">{item.caption}</p>}</div></button>)}</div>}
      {events.length > 0 && <div className="mt-10 text-center"><a href="/events" className="font-semibold text-forest-700 hover:text-forest-500">Explore event details and recaps →</a></div>}
    </Section>
    {selected && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setSelected(null)}><button onClick={() => setSelected(null)} aria-label="Close image" className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"><X className="h-5 w-5" /></button><img src={selected.image_url} alt={selected.caption || ''} className="max-h-[85vh] max-w-full rounded-xl object-contain" onClick={(event) => event.stopPropagation()} /></div>}
  </>;
}
