import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Programme, ProgrammeStep, ProgrammeLink, ConnectStep, CountyEvent } from '@/data/programmes';
import type { LivestockSystem } from '@/data/livestockSystems';
import type { PartnerCategory, YouthOpportunity } from '@/data/partners';
import type { Opportunity } from '@/data/opportunities';

/* ── Programmes ── */

interface DbProgramme {
  id: string;
  slug: string;
  number: string;
  short_name: string;
  headline: string;
  tagline: string;
  description: string;
  icon_key: string;
  image: string;
  accent_class: string;
  cta_primary_label: string;
  cta_primary_to: string;
  cta_secondary_label: string | null;
  cta_secondary_to: string | null;
  cta_tertiary_label: string | null;
  cta_tertiary_to: string | null;
  key_points: string[];
  sort_order: number;
}

interface DbProgrammeStep {
  id: string;
  title: string;
  description: string;
  sort_order: number;
}

interface DbProgrammeLink {
  id: string;
  label: string;
  link_to: string;
  sort_order: number;
}

function mapProgramme(
  p: DbProgramme,
  steps: ProgrammeStep[],
  links: ProgrammeLink[],
): Programme {
  return {
    slug: p.slug,
    number: p.number,
    shortName: p.short_name,
    headline: p.headline,
    tagline: p.tagline,
    description: p.description,
    iconKey: p.icon_key,
    image: p.image,
    accentClass: p.accent_class,
    steps,
    ctaPrimary: { label: p.cta_primary_label, to: p.cta_primary_to },
    ctaSecondary: p.cta_secondary_label
      ? { label: p.cta_secondary_label, to: p.cta_secondary_to ?? '' }
      : undefined,
    ctaTertiary: p.cta_tertiary_label
      ? { label: p.cta_tertiary_label, to: p.cta_tertiary_to ?? '' }
      : undefined,
    linkedProgrammes: links,
    keyPoints: p.key_points ?? [],
  };
}

export function useProgrammes() {
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    (async () => {
      const { data: progs } = await supabase
        .from('programmes')
        .select('*')
        .order('sort_order', { ascending: true });
      if (!active || !progs) { setLoading(false); return; }

      const result: Programme[] = [];
      for (const p of progs as DbProgramme[]) {
        const [{ data: stepRows }, { data: linkRows }] = await Promise.all([
          supabase!.from('programme_steps')
            .select('id, title, description, sort_order')
            .eq('programme_id', p.id)
            .order('sort_order', { ascending: true }),
          supabase!.from('programme_links')
            .select('id, label, link_to, sort_order')
            .eq('programme_id', p.id)
            .order('sort_order', { ascending: true }),
        ]);
        const steps: ProgrammeStep[] = (stepRows as DbProgrammeStep[] ?? []).map(s => ({
          title: s.title,
          description: s.description,
        }));
        const links: ProgrammeLink[] = (linkRows as DbProgrammeLink[] ?? []).map(l => ({
          label: l.label,
          to: l.link_to,
        }));
        result.push(mapProgramme(p, steps, links));
      }
      if (active) { setProgrammes(result); setLoading(false); }
    })();
    return () => { active = false; };
  }, []);

  return { programmes, loading };
}

export function useProgramme(slug: string) {
  const [programme, setProgramme] = useState<Programme | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    (async () => {
      const { data: p } = await supabase
        .from('programmes')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();
      if (!active || !p) { setLoading(false); return; }

      const dbP = p as DbProgramme;
      const [{ data: stepRows }, { data: linkRows }] = await Promise.all([
        supabase!.from('programme_steps')
          .select('id, title, description, sort_order')
          .eq('programme_id', dbP.id)
          .order('sort_order', { ascending: true }),
        supabase!.from('programme_links')
          .select('id, label, link_to, sort_order')
          .eq('programme_id', dbP.id)
          .order('sort_order', { ascending: true }),
      ]);
      const steps: ProgrammeStep[] = (stepRows as DbProgrammeStep[] ?? []).map(s => ({
        title: s.title,
        description: s.description,
      }));
      const links: ProgrammeLink[] = (linkRows as DbProgrammeLink[] ?? []).map(l => ({
        label: l.label,
        to: l.link_to,
      }));
      if (active) { setProgramme(mapProgramme(dbP, steps, links)); setLoading(false); }
    })();
    return () => { active = false; };
  }, [slug]);

  return { programme, loading };
}

/* ── Connect Steps ── */

interface DbConnectStep {
  verb: string;
  icon_key: string;
  description: string;
}

export function useConnectSteps() {
  const [connectSteps, setConnectSteps] = useState<ConnectStep[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('connect_steps')
      .select('verb, icon_key, description')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setConnectSteps(
          (data as DbConnectStep[]).map(s => ({
            verb: s.verb,
            iconKey: s.icon_key,
            description: s.description,
          })),
        );
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { connectSteps, loading };
}

/* ── County Events ── */

interface DbCountyEvent {
  title: string;
  date: string;
  time: string;
  venue: string;
  county: string;
  theme: string;
  status: string;
  confirmed: boolean;
}

export function useCountyEvents() {
  const [events, setEvents] = useState<CountyEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('county_events')
      .select('title, date, time, venue, county, theme, status, confirmed')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setEvents(data as CountyEvent[]);
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { events, loading };
}

/* ── Livestock Systems ── */

interface DbLivestockSystem {
  slug: string;
  name: string;
  short_name: string;
  icon_key: string;
  image: string;
  tagline: string;
  overview: string;
  challenges: string[];
  breeding: string;
  feeding: string;
  health: string;
  technology: string;
  business: string;
  markets: string;
  programmes: string[];
}

export function useLivestockSystems() {
  const [livestockSystems, setLivestockSystems] = useState<LivestockSystem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('livestock_systems')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setLivestockSystems(
          (data as DbLivestockSystem[]).map(s => ({
            slug: s.slug,
            name: s.name,
            shortName: s.short_name,
            iconKey: s.icon_key,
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
          })),
        );
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { livestockSystems, loading };
}

export function useLivestockSystem(slug: string) {
  const [system, setSystem] = useState<LivestockSystem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('livestock_systems')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      .then(({ data }) => {
        if (!active) return;
        if (!data) { setLoading(false); return; }
        const s = data as DbLivestockSystem;
        setSystem({
          slug: s.slug,
          name: s.name,
          shortName: s.short_name,
          iconKey: s.icon_key,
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
        });
        setLoading(false);
      });
    return () => { active = false; };
  }, [slug]);

  return { system, loading };
}

/* ── Partner Categories ── */

interface DbPartnerCategory {
  name: string;
  role: string;
  pathway: string;
  icon_key: string;
}

export function usePartnerCategories() {
  const [partnerCategories, setPartnerCategories] = useState<PartnerCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('partner_categories')
      .select('name, role, pathway, icon_key')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setPartnerCategories(
          (data as DbPartnerCategory[]).map(c => ({
            name: c.name,
            role: c.role,
            pathway: c.pathway,
            iconKey: c.icon_key,
          })),
        );
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { partnerCategories, loading };
}

/* ── Youth Opportunities ── */

interface DbYouthOpportunity {
  title: string;
  description: string;
}

export function useYouthOpportunities() {
  const [youthOpportunities, setYouthOpportunities] = useState<YouthOpportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('youth_opportunities')
      .select('title, description')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setYouthOpportunities(data as YouthOpportunity[]);
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { youthOpportunities, loading };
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
  is_sample: boolean;
}

export function useOpportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('opportunities')
      .select('id, title, type, category, location, status, description, is_sample')
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setOpportunities(
          (data as DbOpportunity[]).map(o => ({
            id: o.id,
            title: o.title,
            type: o.type as Opportunity['type'],
            category: o.category,
            location: o.location,
            status: o.status as Opportunity['status'],
            description: o.description,
            sample: o.is_sample,
          })),
        );
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { opportunities, loading };
}

/* ── Opportunity Categories ── */

export function useOpportunityCategories() {
  const [opportunityCategories, setOpportunityCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) { setLoading(false); return; }
    let active = true;
    supabase
      .from('opportunity_categories')
      .select('name')
      .order('sort_order', { ascending: true })
      .then(({ data }) => {
        if (!active || !data) { setLoading(false); return; }
        setOpportunityCategories((data as { name: string }[]).map(c => c.name));
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  return { opportunityCategories, loading };
}
