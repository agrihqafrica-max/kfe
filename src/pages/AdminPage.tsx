import { useEffect, useState, useCallback } from 'react';
import {
  Calendar, Users, Wheat, Handshake, ArrowLeftRight, Rocket, Trash2,
  LogOut, ChevronDown, Inbox, LayoutDashboard, ImagePlus, XCircle, Award, Shield,
} from 'lucide-react';
import { useAuth } from '@/lib/useAuth';
import { navigate } from '@/components/Router';
import { supabase } from '@/lib/supabase';
import { uploadPublicImage } from '@/lib/uploadImage';
import { PanelHeader, Field, inputClass, textareaClass, RowCard, Modal, SaveButton, useTable } from '@/components/admin/AdminPrimitives';
import { PartnerLogosPanel } from '@/components/admin/PartnerLogosPanel';
import { BRAND } from '@/lib/brand';
import { DEFAULT_PROFILE, type SiteProfile } from '@/lib/siteProfile';

type Tab = 'overview' | 'profile' | 'events' | 'programmes' | 'livestock' | 'partners' | 'partnerLogos' | 'opportunities' | 'youth' | 'submissions' | 'security';

const TABS: { id: Tab; label: string; icon: typeof Calendar }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'profile', label: 'KFE Profile', icon: ImagePlus },
  { id: 'events', label: 'Events', icon: Calendar },
  { id: 'programmes', label: 'Programmes', icon: Rocket },
  { id: 'livestock', label: 'Livestock Systems', icon: Wheat },
  { id: 'partners', label: 'Partners', icon: Handshake },
  { id: 'partnerLogos', label: 'Partner Logos', icon: Award },
  { id: 'opportunities', label: 'Opportunities', icon: ArrowLeftRight },
  { id: 'youth', label: 'Youth Opportunities', icon: Users },
  { id: 'submissions', label: 'Form Submissions', icon: Inbox },
  { id: 'security', label: 'Security', icon: Shield },
];

export function AdminPage() {
  const { user, loading, isAdmin, adminCheckLoading, signOut } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');

  if (loading || adminCheckLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-forest-900">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-gold-300" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    navigate('/admin/login');
    return null;
  }

  return (
    <div className="min-h-screen bg-forest-50">
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-forest-100 bg-white shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-extrabold text-forest-800">{BRAND.name}</span>
            <span className="rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-bold text-gold-800">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="text-sm font-semibold text-forest-600 hover:text-forest-800">
              View site
            </button>
            <button onClick={async () => { await signOut(); navigate('/admin/login'); }} className="inline-flex items-center gap-1.5 rounded-lg bg-forest-50 px-3 py-1.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:flex lg:gap-6 lg:py-8">
        {/* Sidebar */}
        <aside className="mb-4 lg:mb-0 lg:w-56 lg:shrink-0">
          <nav className="flex gap-1 overflow-x-auto rounded-xl border border-forest-100 bg-white p-2 lg:flex-col">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${tab === t.id ? 'bg-forest-700 text-white' : 'text-forest-700 hover:bg-forest-50'}`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">
          {tab === 'overview' && <OverviewPanel onNavigate={setTab} />}
          {tab === 'profile' && <ProfilePanel />}
          {tab === 'events' && <EventsPanel />}
          {tab === 'programmes' && <ProgrammesPanel />}
          {tab === 'livestock' && <LivestockPanel />}
          {tab === 'partners' && <PartnersPanel />}
          {tab === 'partnerLogos' && <PartnerLogosPanel />}
          {tab === 'opportunities' && <OpportunitiesPanel />}
          {tab === 'youth' && <YouthPanel />}
          {tab === 'submissions' && <SubmissionsPanel />}
          {tab === 'security' && <SecurityPanel onSignOut={async () => { await signOut(); navigate('/admin/login'); }} />}
        </div>
      </div>
    </div>
  );
}

// ── Overview ──
function OverviewPanel({ onNavigate }: { onNavigate: (t: Tab) => void }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  useEffect(() => {
    if (!supabase) return;
    const tables = ['events', 'programmes', 'livestock_systems', 'partners', 'opportunities', 'youth_opportunities', 'form_submissions'];
    if (!supabase) return;
    Promise.all(tables.map(async (t) => {
      if (!supabase) return [t, 0];
      const { count } = await supabase.from(t).select('*', { count: 'exact', head: true });
      return [t, count ?? 0];
    })).then((entries) => setCounts(Object.fromEntries(entries)));
  }, []);

  const cards = [
    { tab: 'events' as Tab, label: 'Events', count: counts.events ?? '-' },
    { tab: 'programmes' as Tab, label: 'Programmes', count: counts.programmes ?? '-' },
    { tab: 'livestock' as Tab, label: 'Livestock Systems', count: counts.livestock_systems ?? '-' },
    { tab: 'partners' as Tab, label: 'Partners', count: counts.partners ?? '-' },
    { tab: 'opportunities' as Tab, label: 'Opportunities', count: counts.opportunities ?? '-' },
    { tab: 'youth' as Tab, label: 'Youth Opportunities', count: counts.youth_opportunities ?? '-' },
    { tab: 'submissions' as Tab, label: 'Form Submissions', count: counts.form_submissions ?? '-' },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-extrabold text-dark-text">Dashboard Overview</h1>
      <p className="mt-1 text-sm text-muted-text">Manage all content sections of your website from here.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <button
            key={c.label}
            onClick={() => onNavigate(c.tab)}
            className="rounded-2xl border border-forest-100 bg-white p-5 text-left shadow-sm transition-all hover:shadow-md hover:border-forest-300"
          >
            <p className="font-display text-3xl font-extrabold text-forest-700">{c.count}</p>
            <p className="mt-1 text-sm font-semibold text-muted-text">{c.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── KFE Profile ──
function ProfilePanel() {
  const [profile, setProfile] = useState<SiteProfile>(DEFAULT_PROFILE);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.from('site_profile').select('*').limit(1).maybeSingle().then(({ data }) => {
      if (data) setProfile(data as SiteProfile);
      setLoading(false);
    });
  }, []);

  const update = (field: keyof SiteProfile, value: string | null) => setProfile((current) => ({ ...current, [field]: value }));

  const saveProfile = async () => {
    if (!supabase) return;
    setBusy(true);
    const { id, ...values } = profile;
    await supabase.from('site_profile').update({ ...values, updated_at: new Date().toISOString() }).eq('id', id);
    setBusy(false);
  };

  const uploadLogo = async (file: File) => {
    setUploadingLogo(true);
    const url = await uploadPublicImage('event-images', file, 'profile');
    setUploadingLogo(false);
    if (url) update('logo_url', url);
  };

  if (loading) return <p className="text-sm text-muted-text">Loading profile…</p>;

  return (
    <div>
      <PanelHeader title="KFE Profile" desc="Manage the organisation profile, contact details, logo and social media links shown across the site." />
      <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Organisation name"><input className={inputClass} value={profile.name} onChange={(e) => update('name', e.target.value)} /></Field>
          <Field label="Short name"><input className={inputClass} value={profile.short_name} onChange={(e) => update('short_name', e.target.value)} /></Field>
          <div className="sm:col-span-2"><Field label="Tagline"><input className={inputClass} value={profile.tagline} onChange={(e) => update('tagline', e.target.value)} /></Field></div>
          <div className="sm:col-span-2"><Field label="About KFE"><textarea className={textareaClass} value={profile.about} onChange={(e) => update('about', e.target.value)} /></Field></div>
          <Field label="Vision"><textarea className={textareaClass} value={profile.vision} onChange={(e) => update('vision', e.target.value)} /></Field>
          <Field label="Mission"><textarea className={textareaClass} value={profile.mission} onChange={(e) => update('mission', e.target.value)} /></Field>
          <Field label="Email"><input type="email" className={inputClass} value={profile.email} onChange={(e) => update('email', e.target.value)} /></Field>
          <Field label="Phone"><input className={inputClass} value={profile.phone} onChange={(e) => update('phone', e.target.value)} /></Field>
          <Field label="Location"><input className={inputClass} value={profile.location} onChange={(e) => update('location', e.target.value)} /></Field>
          <Field label="WhatsApp link"><input className={inputClass} value={profile.whatsapp_url} onChange={(e) => update('whatsapp_url', e.target.value)} /></Field>
        </div>

        <div className="mt-7 rounded-xl border border-forest-100 bg-forest-50/50 p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-text">Logo</p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <img src={profile.logo_url} alt="KFE logo preview" className="h-28 w-28 rounded-xl object-contain mix-blend-multiply" />
            <div className="flex-1"><label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-forest-700 px-4 py-2 text-sm font-bold text-white hover:bg-forest-600"><ImagePlus className="h-4 w-4" /> {uploadingLogo ? 'Uploading…' : 'Upload new logo'}<input type="file" accept="image/*" className="hidden" disabled={uploadingLogo} onChange={(e) => { const file = e.target.files?.[0]; if (file) uploadLogo(file); }} /></label><p className="mt-2 text-xs text-muted-text">The white background is blended away in the header and footer.</p></div>
          </div>
        </div>

        <div className="mt-7">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-muted-text">Social media links</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Facebook"><input className={inputClass} placeholder="Paste Facebook URL" value={profile.facebook_url ?? ''} onChange={(e) => update('facebook_url', e.target.value || null)} /></Field>
            <Field label="Instagram"><input className={inputClass} placeholder="Paste Instagram URL" value={profile.instagram_url ?? ''} onChange={(e) => update('instagram_url', e.target.value || null)} /></Field>
            <Field label="LinkedIn"><input className={inputClass} placeholder="Paste LinkedIn URL" value={profile.linkedin_url ?? ''} onChange={(e) => update('linkedin_url', e.target.value || null)} /></Field>
            <Field label="X"><input className={inputClass} placeholder="Paste X URL" value={profile.x_url ?? ''} onChange={(e) => update('x_url', e.target.value || null)} /></Field>
            <Field label="YouTube"><input className={inputClass} placeholder="Paste YouTube URL" value={profile.youtube_url ?? ''} onChange={(e) => update('youtube_url', e.target.value || null)} /></Field>
            <Field label="TikTok"><input className={inputClass} placeholder="Paste TikTok URL" value={profile.tiktok_url ?? ''} onChange={(e) => update('tiktok_url', e.target.value || null)} /></Field>
          </div>
        </div>

        <div className="mt-7 flex justify-end"><SaveButton onClick={saveProfile} busy={busy} /></div>
      </div>
    </div>
  );
}

// ── Generic helpers ──
// ── Events ──
interface EventRow {
  id: string; title: string; slug: string; date: string; time: string; venue: string;
  county: string; theme: string; status: string; confirmed: boolean; sort_order: number;
  poster_url: string | null; summary: string; description: string;
  highlights: string[]; video_url: string | null; published: boolean;
}
interface GalleryImage { id: string; event_id: string; image_url: string; caption: string; sort_order: number; }

function EventsPanel() {
  const { rows, loading, save, remove, error } = useTable<EventRow>('events');
  const [editing, setEditing] = useState<EventRow | null>(null);
  const [busy, setBusy] = useState(false);
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [galleryLoading, setGalleryLoading] = useState(false);
  const [galleryCaption, setGalleryCaption] = useState('');
  const [uploadingPoster, setUploadingPoster] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const blank = (): EventRow => ({ id: '', title: '', slug: '', date: '', time: '', venue: '', county: '', theme: '', status: 'Date announced', confirmed: false, sort_order: rows.length + 1, poster_url: null, summary: '', description: '', highlights: [], video_url: null, published: true });

  const loadGallery = useCallback(async (eventId: string) => {
    if (!supabase || !eventId) return;
    setGalleryLoading(true);
    const { data } = await supabase.from('event_gallery').select('*').eq('event_id', eventId).order('sort_order', { ascending: true });
    setGallery((data ?? []) as GalleryImage[]);
    setGalleryLoading(false);
  }, []);

  const handleEdit = (row: EventRow) => {
    setEditing(row);
    setGallery([]);
    if (row.id) loadGallery(row.id);
  };

  const handleSave = async () => {
    if (!editing) return;
    setBusy(true);
    const rowToSave = {
      ...editing,
      slug: editing.slug || editing.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
    };
    const error = await save(rowToSave);
    if (error) {
      setSaveError(error);
      setBusy(false);
      return;
    }
    setBusy(false);
    setEditing(null);
  };

  const handlePosterUpload = async (file: File) => {
    if (!editing) return;
    setUploadingPoster(true);
    const url = await uploadPublicImage('event-images', file, 'posters');
    setUploadingPoster(false);
    if (url) setEditing({ ...editing, poster_url: url });
  };

  const handleGalleryUpload = async (file: File) => {
    if (!editing?.id) return;
    setUploadingGallery(true);
    const url = await uploadPublicImage('event-images', file, 'gallery');
    setUploadingGallery(false);
    if (!url || !supabase) return;
    const { data } = await supabase.from('event_gallery').insert({ event_id: editing.id, image_url: url, caption: galleryCaption, sort_order: gallery.length + 1 }).select().single();
    if (data) {
      setGallery([...gallery, data as GalleryImage]);
      setGalleryCaption('');
    }
  };

  const removeGalleryImage = async (id: string) => {
    if (!supabase) return;
    await supabase.from('event_gallery').delete().eq('id', id);
    setGallery(gallery.filter((g) => g.id !== id));
  };

  return (
    <div>
      <PanelHeader title="Events" desc="Manage county exhibition events, posters and galleries." onAdd={() => { setEditing(blank()); setGallery([]); }} />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <RowCard key={r.id} title={r.title} subtitle={`${r.county} · ${r.date}${r.published ? '' : ' · Unpublished'}`} onEdit={() => handleEdit(r)} onDelete={() => remove(r.id)}>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${r.status === 'Completed' ? 'bg-forest-50 text-forest-700' : 'bg-gold-100 text-gold-800'}`}>{r.status}</span>
                {!r.published && <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-bold text-red-600">Hidden from public</span>}
              </div>
              {r.poster_url && <img src={r.poster_url} alt={r.title} className="mt-3 h-24 w-auto rounded-lg object-cover" />}
            </RowCard>
          ))}
          {rows.length === 0 && <p className="text-sm text-muted-text">No events yet. Click "Add new" to create one.</p>}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Event' : 'New Event'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <Field label="Title"><input className={inputClass} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></Field>
            <Field label="Web address (slug)"><input className={inputClass} value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} placeholder="auto-generated from title if left empty" /></Field>
            <Field label="Short summary (shown on cards)"><textarea className={textareaClass} value={editing.summary} onChange={(e) => setEditing({ ...editing, summary: e.target.value })} /></Field>
            <Field label="Full description (what happened / what to expect)"><textarea className={textareaClass + ' min-h-[120px]'} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
            <Field label="Highlights & key activities (one per line)"><textarea className={textareaClass} value={editing.highlights.join('\n')} onChange={(e) => setEditing({ ...editing, highlights: e.target.value.split('\n').filter(Boolean) })} /></Field>
            <Field label="YouTube video link"><input className={inputClass} value={editing.video_url ?? ''} onChange={(e) => setEditing({ ...editing, video_url: e.target.value || null })} placeholder="https://www.youtube.com/watch?v=..." /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Date"><input className={inputClass} value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} /></Field>
              <Field label="Time"><input className={inputClass} value={editing.time} onChange={(e) => setEditing({ ...editing, time: e.target.value })} /></Field>
              <Field label="County"><input className={inputClass} value={editing.county} onChange={(e) => setEditing({ ...editing, county: e.target.value })} /></Field>
              <Field label="Venue"><input className={inputClass} value={editing.venue} onChange={(e) => setEditing({ ...editing, venue: e.target.value })} /></Field>
            </div>
            <Field label="Theme"><input className={inputClass} value={editing.theme} onChange={(e) => setEditing({ ...editing, theme: e.target.value })} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Status">
                <select className={inputClass} value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                  <option>Date announced</option>
                  <option>Upcoming</option>
                  <option>Completed</option>
                  <option>Postponed</option>
                </select>
              </Field>
              <Field label="Sort order"><input type="number" className={inputClass} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></Field>
            </div>
            <label className="flex items-center gap-2 text-sm font-semibold text-dark-text">
              <input type="checkbox" checked={editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} />
              Published (visible to the public)
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-dark-text">
              <input type="checkbox" checked={editing.confirmed} onChange={(e) => setEditing({ ...editing, confirmed: e.target.checked })} />
              Venue confirmed
            </label>

            {/* Poster upload */}
            <div className="rounded-xl border border-forest-100 bg-forest-50/50 p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-text">Event Poster</p>
              {editing.poster_url ? (
                <div className="relative inline-block">
                  <img src={editing.poster_url} alt="Poster preview" className="max-h-48 rounded-lg object-contain" />
                  <button onClick={() => setEditing({ ...editing, poster_url: null })} className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow-lg"><XCircle className="h-4 w-4" /></button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-forest-200 bg-white px-4 py-8 text-center transition-colors hover:border-forest-400">
                  <ImagePlus className="h-6 w-6 text-forest-400" />
                  <span className="mt-2 text-sm font-semibold text-forest-600">{uploadingPoster ? 'Uploading…' : 'Click to upload poster'}</span>
                  <span className="mt-0.5 text-xs text-muted-text">PNG, JPG up to 5MB</span>
                  <input type="file" accept="image/*" className="hidden" disabled={uploadingPoster || !editing.id} onChange={(e) => { const f = e.target.files?.[0]; if (f) handlePosterUpload(f); }} />
                </label>
              )}
              {!editing.id && <p className="mt-2 text-xs text-gold-700">Save the event first, then upload a poster.</p>}
            </div>

            {/* Gallery management */}
            {editing.id && (
              <div className="rounded-xl border border-forest-100 bg-forest-50/50 p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-text">Event Gallery</p>
                {galleryLoading ? <p className="text-sm text-muted-text">Loading gallery…</p> : (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {gallery.map((g) => (
                      <div key={g.id} className="group relative">
                        <img src={g.image_url} alt={g.caption || 'Gallery image'} className="aspect-square w-full rounded-lg object-cover" />
                        {g.caption && <p className="mt-1 truncate text-xs text-muted-text">{g.caption}</p>}
                        <button onClick={() => removeGalleryImage(g.id)} className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"><XCircle className="h-3.5 w-3.5" /></button>
                      </div>
                    ))}
                    <label className="flex aspect-square cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-forest-200 bg-white text-center transition-colors hover:border-forest-400">
                      <div>
                        <ImagePlus className="mx-auto h-5 w-5 text-forest-400" />
                        <span className="mt-1 block text-[10px] font-semibold text-forest-600">{uploadingGallery ? 'Uploading…' : 'Add photo'}</span>
                      </div>
                      <input type="file" accept="image/*" className="hidden" disabled={uploadingGallery} onChange={(e) => { const f = e.target.files?.[0]; if (f) handleGalleryUpload(f); }} />
                    </label>
                  </div>
                )}
                <input className={inputClass + ' mt-3'} placeholder="Caption for next uploaded photo (optional)" value={galleryCaption} onChange={(e) => setGalleryCaption(e.target.value)} />
              </div>
            )}

            {saveError && <p className="rounded-lg bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700">{saveError}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Programmes ──
interface ProgrammeRow {
  id: string; slug: string; number: string; short_name: string; headline: string;
  tagline: string; description: string; image: string; accent_class: string;
  icon_name: string; steps: { title: string; description: string }[];
  key_points: string[]; cta_primary: { label: string; to: string } | null;
  cta_secondary: { label: string; to: string } | null;
  linked_programmes: { label: string; to: string }[];
  sort_order: number;
}
function ProgrammesPanel() {
  const { rows, loading, save, remove, error } = useTable<ProgrammeRow>('programmes');
  const [editing, setEditing] = useState<ProgrammeRow | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): ProgrammeRow => ({
    id: '', slug: '', number: '', short_name: '', headline: '', tagline: '', description: '',
    image: '', accent_class: 'forest', icon_name: 'BookOpenCheck', steps: [], key_points: [],
    cta_primary: null, cta_secondary: null, linked_programmes: [], sort_order: rows.length + 1,
  });

  const handleSave = async () => {
    if (!editing) return;
    setBusy(true);
    const error = await save({ ...editing, steps: editing.steps as unknown as Record<string, unknown>[], key_points: editing.key_points, cta_primary: editing.cta_primary, cta_secondary: editing.cta_secondary, linked_programmes: editing.linked_programmes } as unknown as Partial<ProgrammeRow>);
    setBusy(false);
    if (error) return;
    setEditing(null);
  };

  return (
    <div>
      <PanelHeader title="Programmes" desc="Manage the five structured programmes." onAdd={() => setEditing(blank())} />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <RowCard key={r.id} title={`${r.number} — ${r.short_name}`} subtitle={r.headline} onEdit={() => setEditing(r)} onDelete={() => remove(r.id)} />
          ))}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Programme' : 'New Programme'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Slug"><input className={inputClass} value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></Field>
              <Field label="Number"><input className={inputClass} value={editing.number} onChange={(e) => setEditing({ ...editing, number: e.target.value })} /></Field>
              <Field label="Short name"><input className={inputClass} value={editing.short_name} onChange={(e) => setEditing({ ...editing, short_name: e.target.value })} /></Field>
              <Field label="Icon name"><input className={inputClass} value={editing.icon_name} onChange={(e) => setEditing({ ...editing, icon_name: e.target.value })} /></Field>
            </div>
            <Field label="Headline"><input className={inputClass} value={editing.headline} onChange={(e) => setEditing({ ...editing, headline: e.target.value })} /></Field>
            <Field label="Tagline"><input className={inputClass} value={editing.tagline} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} /></Field>
            <Field label="Description"><textarea className={textareaClass} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
            <Field label="Image URL"><input className={inputClass} value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Accent class"><input className={inputClass} value={editing.accent_class} onChange={(e) => setEditing({ ...editing, accent_class: e.target.value })} /></Field>
              <Field label="Sort order"><input type="number" className={inputClass} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></Field>
            </div>
            <Field label="Key points (one per line)">
              <textarea className={textareaClass} value={editing.key_points.join('\n')} onChange={(e) => setEditing({ ...editing, key_points: e.target.value.split('\n').filter(Boolean) })} />
            </Field>
            <Field label="Steps (title | description, one per line)">
              <textarea className={textareaClass} value={editing.steps.map((s) => `${s.title} | ${s.description}`).join('\n')} onChange={(e) => setEditing({ ...editing, steps: e.target.value.split('\n').filter(Boolean).map((line) => { const [title, ...rest] = line.split('|'); return { title: title.trim(), description: rest.join('|').trim() }; }) })} />
            </Field>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Livestock Systems ──
interface LivestockRow {
  id: string; slug: string; name: string; short_name: string; image: string;
  icon_name: string; tagline: string; overview: string; challenges: string[];
  breeding: string; feeding: string; health: string; technology: string;
  business: string; markets: string; programmes: string[]; sort_order: number;
}
function LivestockPanel() {
  const { rows, loading, save, remove, error } = useTable<LivestockRow>('livestock_systems');
  const [editing, setEditing] = useState<LivestockRow | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): LivestockRow => ({
    id: '', slug: '', name: '', short_name: '', image: '', icon_name: 'Milk',
    tagline: '', overview: '', challenges: [], breeding: '', feeding: '', health: '',
    technology: '', business: '', markets: '', programmes: [], sort_order: rows.length + 1,
  });

  const handleSave = async () => {
    if (!editing) return;
    setBusy(true);
    const error = await save({ ...editing, challenges: editing.challenges, programmes: editing.programmes } as unknown as Partial<LivestockRow>);
    setBusy(false);
    if (error) return;
    setEditing(null);
  };

  return (
    <div>
      <PanelHeader title="Livestock Systems" desc="Manage livestock system pages." onAdd={() => setEditing(blank())} />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <RowCard key={r.id} title={r.name} subtitle={r.tagline} onEdit={() => setEditing(r)} onDelete={() => remove(r.id)} />
          ))}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Livestock System' : 'New Livestock System'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Slug"><input className={inputClass} value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} /></Field>
              <Field label="Icon name"><input className={inputClass} value={editing.icon_name} onChange={(e) => setEditing({ ...editing, icon_name: e.target.value })} /></Field>
              <Field label="Name"><input className={inputClass} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
              <Field label="Short name"><input className={inputClass} value={editing.short_name} onChange={(e) => setEditing({ ...editing, short_name: e.target.value })} /></Field>
            </div>
            <Field label="Image URL"><input className={inputClass} value={editing.image} onChange={(e) => setEditing({ ...editing, image: e.target.value })} /></Field>
            <Field label="Tagline"><input className={inputClass} value={editing.tagline} onChange={(e) => setEditing({ ...editing, tagline: e.target.value })} /></Field>
            <Field label="Overview"><textarea className={textareaClass} value={editing.overview} onChange={(e) => setEditing({ ...editing, overview: e.target.value })} /></Field>
            <Field label="Challenges (one per line)"><textarea className={textareaClass} value={editing.challenges.join('\n')} onChange={(e) => setEditing({ ...editing, challenges: e.target.value.split('\n').filter(Boolean) })} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Breeding"><textarea className={textareaClass} value={editing.breeding} onChange={(e) => setEditing({ ...editing, breeding: e.target.value })} /></Field>
              <Field label="Feeding"><textarea className={textareaClass} value={editing.feeding} onChange={(e) => setEditing({ ...editing, feeding: e.target.value })} /></Field>
              <Field label="Health"><textarea className={textareaClass} value={editing.health} onChange={(e) => setEditing({ ...editing, health: e.target.value })} /></Field>
              <Field label="Technology"><textarea className={textareaClass} value={editing.technology} onChange={(e) => setEditing({ ...editing, technology: e.target.value })} /></Field>
              <Field label="Business"><textarea className={textareaClass} value={editing.business} onChange={(e) => setEditing({ ...editing, business: e.target.value })} /></Field>
              <Field label="Markets"><textarea className={textareaClass} value={editing.markets} onChange={(e) => setEditing({ ...editing, markets: e.target.value })} /></Field>
            </div>
            <Field label="Programmes (one per line)"><textarea className={textareaClass} value={editing.programmes.join('\n')} onChange={(e) => setEditing({ ...editing, programmes: e.target.value.split('\n').filter(Boolean) })} /></Field>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Partners ──
interface PartnerRow {
  id: string; name: string; role: string; pathway: string; icon_name: string; sort_order: number;
}
function PartnersPanel() {
  const { rows, loading, save, remove, error } = useTable<PartnerRow>('partners');
  const [editing, setEditing] = useState<PartnerRow | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): PartnerRow => ({ id: '', name: '', role: '', pathway: '', icon_name: 'Building2', sort_order: rows.length + 1 });

  const handleSave = async () => {
    if (!editing) return;
    setBusy(true);
    const error = await save(editing);
    setBusy(false);
    if (error) return;
    setEditing(null);
  };

  return (
    <div>
      <PanelHeader title="Partners" desc="Manage partner categories." onAdd={() => setEditing(blank())} />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <RowCard key={r.id} title={r.name} subtitle={r.role} onEdit={() => setEditing(r)} onDelete={() => remove(r.id)} />
          ))}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Partner' : 'New Partner'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <Field label="Name"><input className={inputClass} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></Field>
            <Field label="Role"><textarea className={textareaClass} value={editing.role} onChange={(e) => setEditing({ ...editing, role: e.target.value })} /></Field>
            <Field label="Pathway"><textarea className={textareaClass} value={editing.pathway} onChange={(e) => setEditing({ ...editing, pathway: e.target.value })} /></Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Icon name"><input className={inputClass} value={editing.icon_name} onChange={(e) => setEditing({ ...editing, icon_name: e.target.value })} /></Field>
              <Field label="Sort order"><input type="number" className={inputClass} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></Field>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Opportunities ──
interface OppRow {
  id: string; id_code: string; title: string; type: string; category: string;
  location: string; status: string; description: string; sample: boolean; sort_order: number;
}
function OpportunitiesPanel() {
  const { rows, loading, save, remove, error } = useTable<OppRow>('opportunities');
  const [editing, setEditing] = useState<OppRow | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): OppRow => ({ id: '', id_code: '', title: '', type: 'need', category: '', location: '', status: 'Introduction', description: '', sample: true, sort_order: rows.length + 1 });

  const handleSave = async () => {
    if (!editing) return;
    setBusy(true);
    await save(editing);
    setBusy(false);
    setEditing(null);
  };

  return (
    <div>
      <PanelHeader title="Opportunities" desc="Manage deal and opportunity listings." onAdd={() => setEditing(blank())} />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <RowCard key={r.id} title={r.title} subtitle={`${r.id_code} · ${r.type} · ${r.category}`} onEdit={() => setEditing(r)} onDelete={() => remove(r.id)} />
          ))}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Opportunity' : 'New Opportunity'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="ID code"><input className={inputClass} value={editing.id_code} onChange={(e) => setEditing({ ...editing, id_code: e.target.value })} /></Field>
              <Field label="Type">
                <select className={inputClass} value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })}>
                  <option value="need">Need</option>
                  <option value="offer">Offer</option>
                </select>
              </Field>
              <Field label="Category"><input className={inputClass} value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} /></Field>
              <Field label="Location"><input className={inputClass} value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} /></Field>
              <Field label="Status"><input className={inputClass} value={editing.status} onChange={(e) => setEditing({ ...editing, status: e.target.value })} /></Field>
              <Field label="Sort order"><input type="number" className={inputClass} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></Field>
            </div>
            <Field label="Title"><input className={inputClass} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></Field>
            <Field label="Description"><textarea className={textareaClass} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
            <label className="flex items-center gap-2 text-sm font-semibold text-dark-text">
              <input type="checkbox" checked={editing.sample} onChange={(e) => setEditing({ ...editing, sample: e.target.checked })} />
              Sample listing
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Youth Opportunities ──
interface YouthRow { id: string; title: string; description: string; sort_order: number; }
function YouthPanel() {
  const { rows, loading, save, remove, error } = useTable<YouthRow>('youth_opportunities');
  const [editing, setEditing] = useState<YouthRow | null>(null);
  const [busy, setBusy] = useState(false);

  const blank = (): YouthRow => ({ id: '', title: '', description: '', sort_order: rows.length + 1 });

  const handleSave = async () => {
    if (!editing) return;
    setBusy(true);
    await save(editing);
    setBusy(false);
    setEditing(null);
  };

  return (
    <div>
      <PanelHeader title="Youth Opportunities" desc="Manage youth enterprise opportunity cards." onAdd={() => setEditing(blank())} />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.map((r) => (
            <RowCard key={r.id} title={r.title} subtitle={r.description} onEdit={() => setEditing(r)} onDelete={() => remove(r.id)} />
          ))}
        </div>
      )}
      {editing && (
        <Modal title={editing.id ? 'Edit Youth Opportunity' : 'New Youth Opportunity'} onClose={() => setEditing(null)}>
          <div className="space-y-4">
            <Field label="Title"><input className={inputClass} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></Field>
            <Field label="Description"><textarea className={textareaClass} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></Field>
            <Field label="Sort order"><input type="number" className={inputClass} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} /></Field>
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="rounded-xl bg-forest-50 px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-100">Cancel</button>
              <SaveButton onClick={handleSave} busy={busy} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Form Submissions ──
interface SubmissionRow { id: string; form_slug: string; data: Record<string, string>; reviewed: boolean; created_at: string; }
function SubmissionsPanel() {
  const { rows, loading, remove, reload, error } = useTable<SubmissionRow>('form_submissions');
  const [expanded, setExpanded] = useState<string | null>(null);

  const markReviewed = async (id: string, reviewed: boolean) => {
    if (!supabase) return;
    await supabase.from('form_submissions').update({ reviewed }).eq('id', id);
    await reload();
  };

  return (
    <div>
      <PanelHeader title="Form Submissions" desc="Review submissions from website forms." />
      {error && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {loading ? <p className="text-muted-text">Loading…</p> : (
        <div className="space-y-3">
          {rows.length === 0 && <p className="text-sm text-muted-text">No submissions yet.</p>}
          {rows.map((r) => (
            <div key={r.id} className="rounded-xl border border-forest-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-dark-text">{r.form_slug}</p>
                  <p className="mt-0.5 text-sm text-muted-text">{new Date(r.created_at).toLocaleString()}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${r.reviewed ? 'bg-green-100 text-green-700' : 'bg-gold-100 text-gold-800'}`}>
                    {r.reviewed ? 'Reviewed' : 'New'}
                  </span>
                  <button onClick={() => setExpanded(expanded === r.id ? null : r.id)} className="rounded-lg p-2 text-forest-600 hover:bg-forest-50">
                    <ChevronDown className={`h-4 w-4 transition-transform ${expanded === r.id ? 'rotate-180' : ''}`} />
                  </button>
                  <button onClick={() => markReviewed(r.id, !r.reviewed)} className="rounded-lg px-2.5 py-1.5 text-xs font-bold text-forest-700 hover:bg-forest-50">
                    {r.reviewed ? 'Unmark' : 'Mark reviewed'}
                  </button>
                  <button onClick={() => remove(r.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
              {expanded === r.id && (
                <dl className="mt-4 space-y-2 border-t border-forest-50 pt-3">
                  {Object.entries(r.data).map(([key, val]) => (
                    <div key={key} className="flex gap-3 text-sm">
                      <dt className="shrink-0 font-semibold text-muted-text">{key}:</dt>
                      <dd className="text-dark-text">{val}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Security ──
function SecurityPanel({ onSignOut }: { onSignOut: () => void }) {
  const { user } = useAuth();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: 'success' | 'error'; text: string } | null>(null);

  const handleChangePassword = async () => {
    setMessage(null);
    if (newPassword.length < 6) {
      setMessage({ kind: 'error', text: 'Password must be at least 6 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setMessage({ kind: 'error', text: 'The two passwords do not match.' });
      return;
    }
    if (!supabase) {
      setMessage({ kind: 'error', text: 'The database is not connected.' });
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setBusy(false);
    if (error) {
      setMessage({ kind: 'error', text: error.message });
      return;
    }
    setNewPassword('');
    setConfirmPassword('');
    setMessage({ kind: 'success', text: 'Password updated. Use the new password next time you sign in.' });
  };

  return (
    <div>
      <PanelHeader title="Security" desc="Manage your administrator account password." />
      <div className="max-w-lg space-y-6">
        <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 border-b border-forest-50 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-50 text-forest-600">
              <Shield className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-dark-text">Signed-in account</p>
              <p className="text-sm text-muted-text">{user?.email ?? 'Unknown'}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-text">
            This is the only account that can access the admin dashboard. Only someone signed in
            with these credentials can change the password below.
          </p>
        </div>

        <div className="rounded-2xl border border-forest-100 bg-white p-6 shadow-sm">
          <h3 className="font-display text-sm font-bold text-dark-text">Change admin password</h3>
          <p className="mt-1 text-sm text-muted-text">Choose a strong password of at least 6 characters.</p>
          <div className="mt-5 space-y-4">
            <Field label="New password">
              <input
                type="password"
                className={inputClass}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 6 characters"
              />
            </Field>
            <Field label="Confirm new password">
              <input
                type="password"
                className={inputClass}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter the new password"
              />
            </Field>
            {message && (
              <p className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${message.kind === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                {message.text}
              </p>
            )}
            <div className="flex justify-end gap-3 pt-1">
              <SaveButton onClick={handleChangePassword} busy={busy} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-red-100 bg-red-50/40 p-6">
          <h3 className="font-display text-sm font-bold text-red-800">Sign out</h3>
          <p className="mt-1 text-sm text-red-700/80">End your admin session. You will need to sign in again to return to the dashboard.</p>
          <button
            onClick={onSignOut}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-red-700"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    </div>
  );
}
