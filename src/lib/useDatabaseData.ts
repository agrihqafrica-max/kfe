import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Programme, ProgrammeStep, ProgrammeLink, CountyEvent } from '@/data/programmes';
import type { LivestockSystem } from '@/data/livestockSystems';
import type { PartnerCategory, YouthOpportunity } from '@/data/partners';
import type { Opportunity } from '@/data/opportunities';

function useTableRows<Row, T>(
  table: string,
  orderColumn: string,
  map: (row: Row) => T,
): { items: T[]; loading: boolean } {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from(table)
      .select('*')
      .order(orderColumn, { ascending: true })
      .then(({ data }) => {
        if (!active) return;
        setItems(((data ?? []) as Row[]).map(map));
        setLoading(false);
      });
    return () => { active = false; };
  }, [table, orderColumn]);

  return { items, loading };
}

function useTableRow<Row, T>(
  table: string,
  column: string,
  value: string,
  map: (row: Row) => T,
): { item: T | null; loading: boolean } {
  const [item, setItem] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from(table)
      .select('*')
      .eq(column, value)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        setItem(data ? map(data as Row) : null);
        setLoading(false);
      });
    return () => { active = false; };
  }, [table, column, value]);

  return { item, loading };
}

/* ── Programmes ── */

interface DbProgramme {
  slug: string;
  number: string;
  short_name: string;
  headline: string;
  tagline: string;
  description: string;
  icon_name: string;
  image: string;
  accent_class: string;
  steps: ProgrammeStep[] | null;
  key_points: string[] | null;
  cta_primary: ProgrammeLink;
  cta_secondary: ProgrammeLink | null;
  cta_tertiary: ProgrammeLink | null;
  linked_programmes: ProgrammeLink[] | null;
}

function mapProgramme(p: DbProgramme): Programme {
  return {
    slug: p.slug,
    number: p.number,
    shortName: p.short_name,
    headline: p.headline,
    tagline: p.tagline,
    description: p.description,
    iconKey: p.icon_name,
    image: p.image,
    accentClass: p.accent_class,
    steps: p.steps ?? [],
    ctaPrimary: p.cta_primary,
    ctaSecondary: p.cta_secondary ?? undefined,
    ctaTertiary: p.cta_tertiary ?? undefined,
    linkedProgrammes: p.linked_programmes ?? [],
    keyPoints: p.key_points ?? [],
  };
}

export function useProgrammes() {
  const { items, loading } = useTableRows<DbProgramme, Programme>('programmes', 'sort_order', mapProgramme);
  return { programmes: items, loading };
}

export function useProgramme(slug: string) {
  const { item, loading } = useTableRow<DbProgramme, Programme>('programmes', 'slug', slug, mapProgramme);
  return { programme: item, loading };
}

/* ── County Events ── */

interface DbEvent extends Omit<CountyEvent, 'highlights'> {
  highlights: string[] | null;
}

function mapEvent(e: DbEvent): CountyEvent {
  return { ...e, highlights: e.highlights ?? [] };
}

export function useCountyEvents() {
  const { items, loading } = useTableRows<DbEvent, CountyEvent>('events', 'sort_order', mapEvent);
  return { events: items, loading };
}

export function useEvent(slug: string) {
  const { item, loading } = useTableRow<DbEvent, CountyEvent>('events', 'slug', slug, mapEvent);
  return { event: item, loading };
}

export function useEventGallery(eventId: string) {
  const { items, loading } = useTableRows<GalleryImageRow, GalleryImageRow>('event_gallery', 'sort_order', (g) => g);
  return { images: eventId ? items.filter((g) => g.event_id === eventId) : [], loading };
}

export interface GalleryImageRow {
  id: string;
  event_id: string;
  image_url: string;
  caption: string;
  sort_order: number;
}

/* ── Livestock Systems ── */

interface DbLivestockSystem {
  slug: string;
  name: string;
  short_name: string;
  icon_name: string;
  image: string;
  tagline: string;
  overview: string;
  challenges: string[] | null;
  breeding: string;
  feeding: string;
  health: string;
  technology: string;
  business: string;
  markets: string;
  programmes: string[] | null;
}

function mapLivestockSystem(s: DbLivestockSystem): LivestockSystem {
  return {
    slug: s.slug,
    name: s.name,
    shortName: s.short_name,
    iconKey: s.icon_name,
    image: s.image,
    tagline: s.tagline,
    overview: s.overview,
    challenges: s.challenges ?? [],
    breeding: s.breeding,
    feeding: s.feeding,
    health: s.health,
    technology: s.technology,
    business: s.business,
    markets: s.markets,
    programmes: s.programmes ?? [],
  };
}

export function useLivestockSystems() {
  const { items, loading } = useTableRows<DbLivestockSystem, LivestockSystem>('livestock_systems', 'sort_order', mapLivestockSystem);
  return { livestockSystems: items, loading };
}

export function useLivestockSystem(slug: string) {
  const { item, loading } = useTableRow<DbLivestockSystem, LivestockSystem>('livestock_systems', 'slug', slug, mapLivestockSystem);
  return { system: item, loading };
}

/* ── Partners ── */

interface DbPartner {
  name: string;
  role: string;
  pathway: string;
  icon_name: string;
}

export function usePartnerCategories() {
  const { items, loading } = useTableRows<DbPartner, PartnerCategory>('partners', 'sort_order', (p) => ({
    name: p.name,
    role: p.role,
    pathway: p.pathway,
    iconKey: p.icon_name,
  }));
  return { partnerCategories: items, loading };
}

/* ── Youth Opportunities ── */

export function useYouthOpportunities() {
  const { items, loading } = useTableRows<YouthOpportunity, YouthOpportunity>('youth_opportunities', 'sort_order', (y) => ({
    title: y.title,
    description: y.description,
  }));
  return { youthOpportunities: items, loading };
}

/* ── Opportunities ── */

interface DbOpportunity {
  id: string;
  title: string;
  type: string;
  category: string;
  location: string;
  status: string;
  description: string;
  sample: boolean;
}

export function useOpportunities() {
  const { items, loading } = useTableRows<DbOpportunity, Opportunity>('opportunities', 'created_at', (o) => ({
    id: o.id,
    title: o.title,
    type: o.type as Opportunity['type'],
    category: o.category,
    location: o.location,
    status: o.status as Opportunity['status'],
    description: o.description,
    sample: o.sample,
  }));
  return { opportunities: items, loading };
}
