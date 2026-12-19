-- Post-event recap fields for the events table.
-- Additive only: no existing columns are dropped or retyped.
alter table public.events
  add column if not exists slug text,
  add column if not exists summary text not null default '',
  add column if not exists description text not null default '',
  add column if not exists highlights jsonb not null default '[]'::jsonb,
  add column if not exists video_url text,
  add column if not exists published boolean not null default true;

-- Backfill slugs for any pre-existing rows from their titles.
update public.events
set slug = lower(regexp_replace(title, '[^a-zA-Z0-9]+', '-', 'g'))
where slug is null and title <> '';

alter table public.events
  add constraint events_slug_key unique (slug);

-- Slugs live in the public URL, so let the read-only public role see them.
grant select (slug) on public.events to anon, authenticated;
